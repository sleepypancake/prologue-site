/**
 * Проверка раскладки в браузере: вставить в консоль страницы дизайна «Архив».
 * Ищет надписи, которые наехали друг на друга, на картинки, на линии (подчёркивания, рамки)
 * или вышли за край листа. `window.checkWider = true` делает буквы чуть шире: Safari переносит строки
 * не так, как Chrome, и впритык рассчитанная строка там уезжает.
 */
(async () => {
  const sheet = document.querySelector('.sheet').getBoundingClientRect();
  const found = [];
  const shown = (el) => el.checkVisibility({ contentVisibilityAuto: true, visibilityProperty: true });
  const text = (el) => { if (el.classList.contains('inked')) return el.getBoundingClientRect(); const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect(); };
  /** Строки текста по отдельности: берём середину строки, где стоят сами буквы. */
  const letters = (root) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), all = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const el = node.parentElement;
      if (!node.data.trim() || !shown(el) || el.closest('summary,script,style,option,textarea,.sr,.big,[data-ghost]') || +getComputedStyle(el).opacity === 0) continue;
      const drawn = el.closest('.inked')?.getBoundingClientRect();
      if (drawn) { all.push({ el, name: node.data.trim().slice(0, 34), left: drawn.left, right: drawn.right, top: drawn.top + drawn.height * 0.12, bottom: drawn.bottom - drawn.height * 0.12 }); continue; }
      const range = document.createRange(); range.selectNodeContents(node);
      const size = parseFloat(getComputedStyle(el).fontSize);
      for (const { left, right, top, bottom, width } of range.getClientRects()) {
        if (width < 3) continue;
        const middle = (top + bottom) / 2;
        all.push({ el, name: node.data.trim().slice(0, 34), left, right, top: middle - size * 0.34, bottom: middle + size * 0.4 });
      }
    }
    return all;
  };
  /** Линии: нижние и верхние рамки элементов без сплошной рамки вокруг. */
  const rules = (root) => [...root.querySelectorAll('*')].flatMap((el) => {
    const css = getComputedStyle(el), { left, right, top, bottom, width } = el.getBoundingClientRect();
    if (width < 8 || !shown(el) || el.closest('summary,svg') || parseFloat(css.borderLeftWidth)) return [];
    const name = el.textContent.trim().slice(0, 24) || el.className;
    const line = (side, y) => (parseFloat(css[`border${side}Width`]) && css[`border${side}Style`] !== 'none' && css[`border${side}Color`] !== 'rgba(0, 0, 0, 0)' ? [{ el, name, left, right, y }] : []);
    return el.closest('.fold > .cover') ? [] : [...line('Bottom', bottom), ...line('Top', top)];
  });
  const check = (root, title) => {
    const rows = letters(root);
    for (const rule of rules(root)) for (const row of rows) {
      if (rule.y > row.top && rule.y < row.bottom && Math.min(rule.right, row.right) - Math.max(rule.left, row.left) > 3) found.push(`${title}линия по буквам: ${row.name} / линия у «${rule.name}»`);
    }
    for (const [i, a] of rows.entries()) for (const b of rows.slice(i + 1)) {
      if (a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el)) continue;
      const x = Math.min(a.right, b.right) - Math.max(a.left, b.left), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (x > 3 && y > 2) found.push(`${title}буквы на буквах ${Math.round(x)}×${Math.round(y)}: ${a.name} / ${b.name}`);
    }
    const words = [...root.querySelectorAll('.t,.line-link,.button,.contents a,.more a,.menu a')].filter((el) => shown(el) && !el.closest('summary') && !el.classList.contains('big'))
      .map((el) => ({ el, name: el.textContent.trim().slice(0, 34), box: text(el) })).filter(({ box }) => box.width);
    const pictures = [...root.querySelectorAll('.print,.strip,.replies,.photo,.film-box')].filter(shown).map((el) => ({ el, name: el.querySelector('img')?.alt || 'снимок', box: el.getBoundingClientRect() }));
    const papers = [...root.querySelectorAll('.leaf,.slip,.airmail,.kraft .body,.index,.tag')].filter(shown).map((el) => ({ el, box: el.getBoundingClientRect() }));
    for (const [i, a] of words.entries()) {
      const film = a.el.closest('.film,.album');
      if (!film && (a.box.right > sheet.right - 4 || a.box.left < sheet.left + 4)) found.push(`${title}край: ${a.name} (${Math.round(a.box.left - sheet.left)}…${Math.round(a.box.right - sheet.left)})`);
      const own = a.el.closest('.leaf,.slip,.airmail,.kraft .body,.index,.tag');
      for (const b of [...words.slice(i + 1), ...pictures]) {
        // колонки сравнивает построчная проверка выше; листок поверх снимка лежит нарочно
        if (a.el.closest('.columns') || (own && pictures.includes(b) && !own.contains(b.el))) continue;
        if (film && b.el.closest('.film,.album')) continue;
        const x = Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left), y = Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top);
        if (x > 3 && y > 3) found.push(`${title}наезд ${Math.round(x)}×${Math.round(y)}: ${a.name} / ${b.name}`);
      }
      for (const { el, box } of papers) {
        if (el.contains(a.el) || (own && own.compareDocumentPosition(el) & 2)) continue;
        const x = Math.min(a.box.right, box.right) - Math.max(a.box.left, box.left), y = Math.min(a.box.bottom, box.bottom) - Math.max(a.box.top, box.top);
        if (x > 9 && y > 9) found.push(`${title}лист закрыл ${Math.round(x)}×${Math.round(y)}: ${a.name} / ${el.textContent.trim().slice(0, 24)}`);
      }
      const mail = root.querySelector('.mail');
      if (mail && shown(mail) && !mail.contains(a.el)) {
        const m = mail.getBoundingClientRect();
        if (Math.min(a.box.right, m.right) - Math.max(a.box.left, m.left) > 3 && Math.min(a.box.bottom, m.bottom + 20) - Math.max(a.box.top, m.top - 12) > 3) found.push(`${title}форма наехала: ${a.name}`);
      }
      const box = a.el.closest('.inside,.note,.card,.page,.tag,.sheet-of-letter,.leaf,.slip,.airmail,.index,.kraft .body')?.getBoundingClientRect();
      if (box && (a.box.bottom > box.bottom - 4 || a.box.right > box.right - 4)) found.push(`${title}не влезает: ${a.name}`);
    }
  };
  const folds = [...document.querySelectorAll('.fold')];
  document.documentElement.classList.remove('wait');
  const style = document.createElement('style');
  style.textContent = '.pop.pre{opacity:1!important;translate:none!important}.sway{transform:none!important}*,::details-content{transition:none!important;animation:none!important}' + (window.checkWider ? 'body *{letter-spacing:.012em}' : '');
  document.head.append(style);
  check(document, '');
  for (const fold of folds.slice(1)) { fold.open = true; await new Promise((done) => setTimeout(done, 150)); check(fold, `[${fold.querySelector('.name').textContent}] `); }
  if (folds[0]) folds[0].open = true;
  style.remove();
  if (document.documentElement.scrollWidth > innerWidth) found.push(`страница шире экрана: ${document.documentElement.scrollWidth}`);
  return [...new Set(found)];
})();
