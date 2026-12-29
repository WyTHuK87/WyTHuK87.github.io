import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';

const ROOT = process.cwd();
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ttf': 'font/ttf', '.woff': 'font/woff', '.woff2': 'font/woff2' };
const server = http.createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = path.resolve(ROOT, '.' + pathname);
    if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403).end(); return; }
    const data = await fs.readFile(file);
    res.writeHead(200, { 'content-type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' });
    res.end(data);
  } catch { res.writeHead(404).end('Not found'); }
});
await new Promise(resolve => server.listen(4173, '127.0.0.1', resolve));
const BASE = 'http://127.0.0.1:4173/';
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
    const badResponses = [];
    page.removeAllListeners('pageerror');
    page.removeAllListeners('console');
    page.removeAllListeners('requestfailed');
    page.removeAllListeners('response');
    page.on('pageerror', e => errors.push(String(e.message || e)));
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push('console: ' + msg.text());
    });
    page.on('response', response => {
      if (response.status() >= 400) {
        badResponses.push({ url: response.url(), status: response.status() });
      }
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
    const sameOriginBadResponses = badResponses.filter(x => {
      try { return new URL(x.url).origin === new URL(BASE).origin && !x.url.endsWith('/favicon.ico'); } catch { return false; }
    });
    const fatal = status === null || status >= 400 || !!navigationError ||
      (!ui.canvas && ui.textLength < 12 && ui.controls === 0) ||
      sameOriginBadResponses.length > 0 ||
      errors.some(x => /uncaught|syntaxerror|referenceerror|typeerror|cannot read properties|is not a function|is not defined/i.test(x));

    results.push({
      slug: game.slug, name: game.name, path: game.path, status,
      navigationError, ui, errors: errors.slice(0, 12),
      failedRequests: failedRequests.slice(0, 20), badResponses: badResponses.slice(0, 20),
      sameOriginFailures, sameOriginBadResponses, fatal
    });
    console.log(JSON.stringify({ slug: game.slug, status, fatal, errors: errors.length,
      failedRequests: failedRequests.length, ui }));
  }
} finally {
  await browser.close();
  server.close();
}

await fs.mkdir('test-results', { recursive: true });
await fs.writeFile('test-results/games-report.json', JSON.stringify({
  testedAt: new Date().toISOString(),
  total: results.length,
  passed: results.filter(x => !x.fatal).length,
  failed: results.filter(x => x.fatal).length,
  results
}, null, 2));
