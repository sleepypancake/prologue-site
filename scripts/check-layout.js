/**
 * Проверка раскладки в браузере: вставить в консоль страницы дизайна «Архив».
 * Ищет надписи, которые наехали друг на друга, на картинки или вышли за край листа.
 */
(async () => {
  const sheet = document.querySelector('.sheet').getBoundingClientRect();
  const found = [];
  const shown = (el) => el.checkVisibility({ contentVisibilityAuto: true, visibilityProperty: true });
  const text = (el) => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect(); };
  const check = (root, title) => {
    const words = [...root.querySelectorAll('.t,.line-link,.button,.contents a,.more a,.menu a')].filter((el) => shown(el) && !el.closest('summary') && !el.classList.contains('big'))
      .map((el) => ({ el, name: el.textContent.trim().slice(0, 34), box: text(el) })).filter(({ box }) => box.width);
    const pictures = [...root.querySelectorAll('.print,.strip,.replies,.pale')].filter(shown).map((el) => ({ el, name: el.querySelector('img')?.alt || 'снимок', box: el.getBoundingClientRect() }));
    for (const [i, a] of words.entries()) {
      const film = a.el.closest('.film');
      if (!film && (a.box.right > sheet.right - 4 || a.box.left < sheet.left + 4)) found.push(`${title}край: ${a.name} (${Math.round(a.box.left - sheet.left)}…${Math.round(a.box.right - sheet.left)})`);
      for (const b of [...words.slice(i + 1), ...pictures]) {
        if (film && b.el.closest('.film')) continue;
        const x = Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left), y = Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top);
        if (x > 3 && y > 3) found.push(`${title}наезд ${Math.round(x)}×${Math.round(y)}: ${a.name} / ${b.name}`);
      }
      const mail = root.querySelector('.mail');
      if (mail && shown(mail) && !mail.contains(a.el)) {
        const m = mail.getBoundingClientRect();
        if (Math.min(a.box.right, m.right) - Math.max(a.box.left, m.left) > 3 && Math.min(a.box.bottom, m.bottom + 20) - Math.max(a.box.top, m.top - 12) > 3) found.push(`${title}форма наехала: ${a.name}`);
      }
      const box = a.el.closest('.inside,.note,.card,.page,.tag,.sheet-of-letter')?.getBoundingClientRect();
      if (box && (a.box.bottom > box.bottom - 4 || a.box.right > box.right - 4)) found.push(`${title}не влезает: ${a.name}`);
    }
  };
  const folds = [...document.querySelectorAll('.fold')];
  document.documentElement.classList.remove('wait');
  const style = document.createElement('style');
  style.textContent = '.pop.pre{opacity:1!important;translate:none!important}.sway{transform:none!important}*,::details-content{transition:none!important;animation:none!important}';
  document.head.append(style);
  check(document, '');
  for (const fold of folds.slice(1)) { fold.open = true; await new Promise((done) => setTimeout(done, 150)); check(fold, `[${fold.querySelector('.name').textContent}] `); }
  if (folds[0]) folds[0].open = true;
  style.remove();
  if (document.documentElement.scrollWidth > innerWidth) found.push(`страница шире экрана: ${document.documentElement.scrollWidth}`);
  return [...new Set(found)];
})();
