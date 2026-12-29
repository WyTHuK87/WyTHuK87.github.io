import { chromium } from 'playwright';
import fs from 'node:fs/promises';

const BASE = 'https://wyhthuk87.github.io/';
const registryResponse = await fetch(BASE + 'games/registry.json', { cache: 'no-store' });
if (!registryResponse.ok) throw new Error('Registry HTTP ' + registryResponse.status);
const registry = await registryResponse.json();
const browser = await chromium.launch({ headless: true });
const results = [];

try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true
  });

  for (const game of registry.games || []) {
    const errors = [];
    const failedRequests = [];
    page.removeAllListeners('pageerror');
    page.removeAllListeners('console');
    page.removeAllListeners('requestfailed');
    page.on('pageerror', e => errors.push(String(e.message || e)));
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push('console: ' + msg.text());
    });
    page.on('requestfailed', req => {
      const failure = req.failure()?.errorText || 'request failed';
      if (!['net::ERR_ABORTED'].includes(failure)) {
        failedRequests.push({ url: req.url(), error: failure });
      }
    });

    let status = null;
    let navigationError = null;
    let ui = { canvas: false, textLength: 0, controls: 0 };
    try {
      const response = await page.goto(new URL(game.path, BASE).href, {
        waitUntil: 'domcontentloaded',
        timeout: 12000
      });
      status = response?.status() ?? null;
      await page.waitForTimeout(4500);
      ui = await page.evaluate(() => ({
        canvas: !!document.querySelector('canvas'),
        textLength: (document.body?.innerText || '').trim().length,
        controls: document.querySelectorAll('button,input,select,[role=button]').length,
        title: document.title
      }));
    } catch (e) {
      navigationError = String(e.message || e);
    }

    const sameOriginFailures = failedRequests.filter(x => {
      try { return new URL(x.url).origin === new URL(BASE).origin; } catch { return false; }
    });
    const fatal = status === null || status >= 400 || !!navigationError ||
      (!ui.canvas && ui.textLength < 12 && ui.controls === 0) ||
      errors.some(x => /uncaught|syntaxerror|referenceerror|typeerror/i.test(x));

    results.push({
      slug: game.slug, name: game.name, path: game.path, status,
      navigationError, ui, errors: errors.slice(0, 12),
      failedRequests: failedRequests.slice(0, 20),
      sameOriginFailures, fatal
    });
    console.log(JSON.stringify({ slug: game.slug, status, fatal, errors: errors.length,
      failedRequests: failedRequests.length, ui }));
  }
} finally {
  await browser.close();
}

await fs.mkdir('test-results', { recursive: true });
await fs.writeFile('test-results/games-report.json', JSON.stringify({
  testedAt: new Date().toISOString(),
  total: results.length,
  passed: results.filter(x => !x.fatal).length,
  failed: results.filter(x => x.fatal).length,
  results
}, null, 2));
