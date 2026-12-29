
(() => {
  const dict = new Map(Object.entries({
    'How to Play':'Как играть','HOW TO PLAY':'КАК ИГРАТЬ','Tap to Start':'Нажми, чтобы начать',
    'Tap to Play':'Нажми, чтобы играть','Tap to start':'Нажми, чтобы начать','Tap to play':'Нажми, чтобы играть',
    'Click to Start':'Нажми, чтобы начать','Click to Play':'Нажми, чтобы играть',
    'Start':'Начать','Play':'Играть','Pause':'Пауза','Resume':'Продолжить','Restart':'Заново',
    'Try Again':'Попробовать снова','Game Over':'Игра окончена','GAME OVER':'ИГРА ОКОНЧЕНА',
    'You Win!':'Победа!','YOU WIN':'ПОБЕДА','Level Complete':'Уровень пройден','LEVEL COMPLETE':'УРОВЕНЬ ПРОЙДЕН',
    'Score':'Счёт','SCORE':'СЧЁТ','SCORE:':'СЧЁТ:','Best':'Рекорд','BEST':'РЕКОРД',
    'Time':'Время','TIME':'ВРЕМЯ','TIME:':'ВРЕМЯ:','Lives':'Жизни','Level':'Уровень',
    'Next':'Далее','Back':'Назад','Continue':'Продолжить','Menu':'Меню','Settings':'Настройки',
    'Sound':'Звук','Music':'Музыка','On':'Вкл.','Off':'Выкл.','Yes':'Да','No':'Нет',
    'Loading...':'Загрузка...','Loading':'Загрузка','Ready?':'Готов?','Get Ready!':'Приготовься!',
    'Swipe to move':'Проводи пальцем, чтобы двигаться','Swipe to move!':'Проводи пальцем, чтобы двигаться!',
    'Swipe in any direction':'Проводи пальцем в любую сторону',
    'Merge tiles with the same number by\nswiping in any direction.\nCombine numbers to reach 2048\nbefore the timer runs out!':'Объединяй одинаковые плитки свайпами в любую сторону.\nСобирай числа, чтобы получить 2048\nдо окончания времени!',
    'Collect coins':'Собирай монеты','Avoid obstacles':'Избегай препятствий',
    'Press SPACE to start':'Нажми ПРОБЕЛ, чтобы начать','Press any key to start':'Нажми любую клавишу, чтобы начать',
    'Tap anywhere':'Нажми в любом месте','Touch to jump':'Коснись экрана, чтобы прыгнуть',
    'New Game':'Новая игра','High Score':'Рекорд','Your Score':'Твой счёт',
    'Game Paused':'Игра на паузе','Are you ready?':'Готов?','Congratulations!':'Поздравляем!',
    'Draw!':'Ничья!','You lose!':'Ты проиграл!','You lost!':'Ты проиграл!',
    'Victory':'Победа','Defeat':'Поражение','Retry':'Повторить','Exit':'Выход'
  }));
  const phrases = [
    ['Merge tiles with the same number by\\nswiping in any direction.\\nCombine numbers to reach 2048\\nbefore the timer runs out!','Объединяй одинаковые плитки свайпами в любую сторону.\\nСобирай числа, чтобы получить 2048\\nдо окончания времени!'],
    ['Swipe in any direction','Проводи пальцем в любую сторону'],
    ['Use arrow keys to move','Управляй стрелками на клавиатуре'],
    ['Move with arrow keys','Двигайся стрелками на клавиатуре'],
    ['Use WASD to move','Управляй клавишами WASD'],
    ['Tap to continue','Нажми, чтобы продолжить'],
    ['Touch to continue','Коснись экрана, чтобы продолжить'],
    ['Tap to jump','Нажми, чтобы прыгнуть'],
    ['Tap to shoot','Нажми, чтобы выстрелить'],
    ['Tap to move','Нажми, чтобы двигаться'],
    ['Swipe to jump','Проведи пальцем, чтобы прыгнуть'],
    ['Swipe left or right','Проведи пальцем влево или вправо'],
    ['Drag to aim','Проведи пальцем, чтобы прицелиться'],
    ['Drag and drop','Перетащи объект'],
    ['Hold to charge','Удерживай, чтобы зарядить'],
    ['Release to fire','Отпусти, чтобы выстрелить'],
    ['Match three or more','Собирай по три и более одинаковых элемента'],
    ['Match 3 or more','Собирай по три и более одинаковых элемента'],
    ['Find matching pairs','Найди одинаковые пары'],
    ['Connect all the dots','Соедини все точки'],
    ['Connect the dots','Соедини точки'],
    ['Collect all coins','Собери все монеты'],
    ['Collect coins','Собирай монеты'],
    ['Avoid obstacles','Избегай препятствий'],
    ["Don't hit the walls","Не врезайся в стены"],
    ["Don't hit the obstacles","Не сталкивайся с препятствиями"],
    ["Don't fall","Не упади"],
    ['Survive as long as possible','Продержись как можно дольше'],
    ['Complete the level','Пройди уровень'],
    ['Level Failed','Уровень не пройден'],
    ['Level Complete','Уровень пройден'],
    ["Time's up!","Время вышло!"],
    ['Out of Time','Время закончилось'],
    ['New Record!','Новый рекорд!'],
    ['Best Score','Лучший результат'],
    ['High Score','Рекорд'],
    ['Your Score','Твой счёт'],
    ['Final Score','Итоговый счёт'],
    ['Remaining Time','Осталось времени'],
    ['Game Paused','Игра на паузе'],
    ['Ready?','Готов?'],
    ['Get Ready!','Приготовься!'],
    ['Play Again','Играть снова'],
    ['Next Level','Следующий уровень'],
    ['Back to Menu','Вернуться в меню'],
    ['Main Menu','Главное меню'],
    ['Instructions','Правила'],
    ['Controls','Управление'],
    ['Start Game','Начать игру'],
    ['Restart Game','Начать заново'],
    ['Choose Level','Выбери уровень'],
    ['Select Level','Выбор уровня'],
    ['Easy','Лёгкий'],
    ['Medium','Средний'],
    ['Hard','Сложный'],
    ['Normal','Обычный'],
    ['Sound On','Звук включён'],
    ['Sound Off','Звук выключен'],
    ['Music On','Музыка включена'],
    ['Music Off','Музыка выключена'],
    ['Game Over','Игра окончена'],
    ['You Win!','Победа!'],
    ['You Lose!','Ты проиграл!'],
    ['Try Again','Попробовать снова'],
    ['Congratulations!','Поздравляем!'],
    ['Loading...','Загрузка...'],
    ['Press any key to start','Нажми любую клавишу, чтобы начать'],
    ['Press SPACE to start','Нажми ПРОБЕЛ, чтобы начать']
  ];
  const tr = value => {
    if (typeof value !== 'string') return value;
    const direct = dict.get(value.trim());
    if (direct) return value.replace(value.trim(), direct);
    let out = value;
    for (const [en, ru] of phrases) out = out.replace(new RegExp(en.replace(/[.*+?^${}()|[\]\\]/g, '\\\\  const tr = value => {
    if (typeof value !== 'string') return value;
    const direct = dict.get(value.trim());
    if (direct) return value.replace(value.trim(), direct);
    return value.replace(/How to Play|Tap to Start|Tap to Play|Click to Start|Click to Play|Game Over|GAME OVER|Level Complete|Score:|SCORE:|Score|SCORE|Time:|TIME:|Time|Restart|Try Again|New Game|High Score|Your Score|Pause|Resume|Continue|Settings|Loading\.\.\./g, s => dict.get(s) || s);
  };'), 'gi'), ru);
    return out;
  };
  const patchPhaser = () => {
    const P = window.Phaser;
    if (!P || !P.GameObjects || P.__wythukRu) return;
    P.__wythukRu = true;
    const factory = P.GameObjects.GameObjectFactory && P.GameObjects.GameObjectFactory.prototype;
    if (factory && factory.text) {
      const original = factory.text;
      factory.text = function(x,y,text,style){ return original.call(this,x,y,tr(text),style); };
    }
    const creator = P.GameObjects.GameObjectCreator && P.GameObjects.GameObjectCreator.prototype;
    if (creator && creator.text) {
      const original = creator.text;
      creator.text = function(config){ if(config && typeof config==='object' && 'text' in config) config={...config,text:tr(config.text)}; return original.call(this,config); };
    }
    const proto = P.GameObjects.Text && P.GameObjects.Text.prototype;
    if (proto && proto.setText) {
      const original = proto.setText;
      proto.setText = function(value){ return original.call(this, Array.isArray(value)?value.map(tr):tr(value)); };
    }
  };
  patchPhaser();
  const translateDom = () => {
    patchPhaser();
    document.querySelectorAll('button,[title],[aria-label],input[placeholder]').forEach(el => {
      for (const attr of ['title','aria-label','placeholder']) {
        if (!el.hasAttribute(attr)) continue;
        const oldValue = el.getAttribute(attr), newValue = tr(oldValue);
        if (newValue !== oldValue) el.setAttribute(attr, newValue);
      }
    });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const next = tr(node.nodeValue);
      if (next !== node.nodeValue) node.nodeValue = next;
    }
  };
  const observer = new MutationObserver(translateDom);
  if (document.body) {
    translateDom();
    observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','aria-label','placeholder']});
  }
  window.addEventListener('load',patchPhaser);
})();
