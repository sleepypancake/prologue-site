/**
 * Красная нить. На первых экранах (блоки с `data-auto`) бежит сама, дальше — за прокруткой;
 * по пути на ней появляются фото. Висящее на нити качается от мыши и касания.
 * Без скриптов и при «уменьшить движение» всё видно сразу и неподвижно.
 */
const sheet = document.querySelector<HTMLElement>('.sheet');
if (sheet) live(sheet);

export {};

function live(root: HTMLElement): void {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 899px)');
  const all = <T extends Element>(selector: string): T[] => [...root.querySelectorAll<T>(selector)];

  interface Line { path: SVGPathElement; svg: SVGSVGElement; length: number; width: number; base: number; section: Element | null; points: [number, number, number, number][] }
  interface Shown { element: Element; at: number; waiting: boolean }
  let lines: Line[] = [];
  let shown: Shown[] = [];
  const hanging = all<HTMLElement>('.sway').map((element) => ({ element, rest: Number(element.dataset['r']), reach: Number(element.dataset['a']), angle: 0, speed: 0 }));

  const measure = (): void => {
    let total = 0;
    lines = all<SVGPathElement>('.th').flatMap((path) => {
      const svg = path.ownerSVGElement!;
      if (!svg.getClientRects().length) return [];
      const length = path.getTotalLength();
      const count = Math.max(2, Math.ceil(length / 9));
      let lowest = -Infinity;
      const points = Array.from({ length: count + 1 }, (_, i): [number, number, number, number] => {
        const at = (length * i) / count;
        const { x, y } = path.getPointAtLength(at);
        lowest = Math.max(lowest, y);
        return [x, y, at, lowest];
      });
      const line = { path, svg, length, width: svg.viewBox.baseVal.width, base: total, section: svg.closest('section'), points };
      total += length;
      return [line];
    });
    const nearest = (section: Element | null, x: number, y: number): number => {
      let best = Infinity, at = 0;
      for (const line of lines) if (line.section === section) for (const point of line.points) {
        const distance = (point[0] - x) ** 2 + (point[1] - y) ** 2;
        if (distance < best) { best = distance; at = line.base + point[2]; }
      }
      return at;
    };
    shown = all<HTMLElement | SVGElement>('.pop,.dot,.env').map((element) => {
      const { x, y, mx, my } = element.dataset;
      return { element, at: nearest(element.closest('section'), Number((phone.matches && mx) || x), Number((phone.matches && my) || y)), waiting: false };
    });
  };

  let current = 0, goal = 0, speed = 0, armed = false, moved = false, last = 0, frame = 0;
  let born = performance.now();
  const typing = root.querySelector('.stage .typing') ? 2400 : 700;

  const paint = (): void => {
    for (const { path, length, base } of lines) {
      const visible = Math.max(0, Math.min(length, current - base));
      path.style.strokeDasharray = visible >= length ? 'none' : `${visible} ${length + 9}`;
      path.style.visibility = visible > 0 ? 'visible' : 'hidden';
    }
    for (const item of shown) if (item.waiting && current > 0 && current >= item.at - 24) {
      item.waiting = false;
      item.element.classList.remove('pre');
      for (const thing of hanging) if (item.element.contains(thing.element)) { thing.angle = -thing.reach; thing.speed = 0; }
    }
  };
  const showAll = (): void => {
    armed = false;
    for (const { path } of lines) { path.style.strokeDasharray = 'none'; path.style.visibility = 'visible'; }
    for (const item of shown) { item.waiting = false; item.element.classList.remove('pre'); }
    for (const thing of hanging) { thing.angle = thing.speed = 0; thing.element.style.transform = `rotate(${thing.rest}deg)`; }
  };
  const arm = (): void => {
    armed = true;
    current = goal = speed = 0;
    born = performance.now();
    for (const item of shown) { item.waiting = true; item.element.classList.add('pre'); }
    paint();
  };
  const aim = (): void => {
    const view = innerHeight;
    const rest = root.getBoundingClientRect().bottom - view;
    const pen = view * (0.74 + 0.26 * Math.max(0, 1 - rest / (view * 0.6)));
    let reached = 0;
    for (const { svg, section, points, base, length, width } of lines) {
      const auto = section instanceof HTMLElement ? section.dataset['auto'] : undefined;
      // высокий блок (на телефоне пакеты идут один под другим) ведёт прокрутка
      if (section instanceof HTMLElement && auto && section.offsetHeight < view * 1.7) {
        const box = section.getBoundingClientRect();
        if (rest < 4 || box.top + Math.min(box.height, view) * Number(auto) < view) { reached = base + length; continue; }
        break;
      }
      const box = svg.getBoundingClientRect();
      const y = (pen - box.top) / (box.width / width);
      if (rest < 4 || points.at(-1)![3] <= y) { reached = base + length; continue; }
      if (points[0]![3] <= y) reached = base + points[points.findLastIndex((point) => point[3] <= y)]![2];
      break;
    }
    goal = Math.max(goal, reached);
    // перешли по оглавлению сразу вниз: то, что осталось выше экрана, не догоняем
    const above = lines.findLast((line) => line.svg.getBoundingClientRect().bottom < 0);
    if (above && current < above.base + above.length) { current = Math.min(goal, above.base + above.length); paint(); }
  };
  const tick = (now: number): void => {
    frame = 0;
    if (document.hidden) return;
    const time = Math.min(0.04, (now - last) / 1000 || 0.016);
    last = now;
    let again = false;
    if (armed) {
      aim();
      const left = goal - current;
      if (now - born < typing && !moved) again = true;
      else if (left > 0.5) {
        const own = lines.find((line) => current < line.base + line.length);
        const gentle = own?.section instanceof HTMLElement && own.section.dataset['auto'] && left < 2300;
        speed += (Math.min(left * 3.2, gentle ? 620 : Math.max(1500, left * 1.4)) - speed) * (1 - Math.exp(-time * 5));
        current += Math.min(left, Math.max(24, speed) * time);
        paint();
        again = true;
      } else speed = 0;
    }
    for (const thing of hanging) if (thing.angle || thing.speed) {
      thing.speed += (-17 * thing.angle - 1.5 * thing.speed) * time;
      thing.angle += thing.speed * time;
      const limit = thing.reach * 1.15;
      if (Math.abs(thing.angle) > limit) { thing.angle = Math.sign(thing.angle) * limit; thing.speed *= 0.4; }
      if (Math.abs(thing.angle) < 0.02 && Math.abs(thing.speed) < 0.05) thing.angle = thing.speed = 0;
      else again = true;
      thing.element.style.transform = `rotate(${(thing.rest + thing.angle).toFixed(3)}deg)`;
    }
    if (again) wake();
  };
  const wake = (): void => { frame ||= requestAnimationFrame(tick); };

  const start = (): void => {
    if (calm.matches) return showAll();
    if (!armed) arm();
    wake();
  };
  measure();
  start();
  document.documentElement.classList.remove('wait');
  addEventListener('scroll', () => { moved = true; wake(); }, { passive: true });
  addEventListener('resize', wake);
  phone.addEventListener('change', () => {
    const wasAt = current > 0;
    measure();
    if (calm.matches) return showAll();
    arm();
    moved ||= wasAt;
    wake();
  });
  calm.addEventListener('change', start);

  for (const thing of hanging) {
    const push = (force: number): void => {
      if (calm.matches) return;
      thing.speed += force;
      wake();
    };
    thing.element.addEventListener('pointerenter', (event) => push((event.movementX < 0 ? -1 : 1) * thing.reach * 3.8));
    thing.element.addEventListener('pointermove', (event) => push(Math.max(-1, Math.min(1, event.movementX / 14)) * thing.reach * 0.8));
    thing.element.addEventListener('pointerdown', () => push(thing.reach * 3));
  }

  // Открываемая папка плавно встаёт в экран. Прокрутка одна и родная: поправки на каждом кадре в Safari дрожат.
  const folds = all<HTMLDetailsElement>('details.fold');
  for (const fold of folds) {
    const summary = fold.querySelector<HTMLElement>(':scope > summary')!;
    summary.addEventListener('click', () => {
      const y = summary.getBoundingClientRect().top;
      for (const other of folds) if (other.open) {
        // Safari прячет содержимое в начале закрытия, а не в конце: держим его видимым, пока папка едет
        other.classList.add('closing');
        setTimeout(() => other.classList.remove('closing'), 900);
        // папка выше закрывается сразу, иначе нажатая уедет из-под пальца
        if (other.compareDocumentPosition(fold) & Node.DOCUMENT_POSITION_FOLLOWING) {
          other.classList.add('snap');
          other.open = false;
          scrollBy({ top: summary.getBoundingClientRect().top - y, behavior: 'instant' });
          requestAnimationFrame(() => other.classList.remove('snap'));
        }
      }
      if (fold.open) return;
      const inside = parseFloat(getComputedStyle(fold).getPropertyValue(phone.matches ? '--mh' : '--h')) * parseFloat(getComputedStyle(document.documentElement).fontSize);
      const top = Math.min(y, Math.max(16, innerHeight - summary.offsetHeight - inside - 24));
      if (y - top > 1) scrollBy({ top: y - top, behavior: calm.matches ? 'instant' : 'smooth' });
    });
  }

  // цветная картинка грузится, только когда на отпечаток посмотрели
  for (const print of all<HTMLElement>('.print')) {
    const load = (): void => { const image = print.querySelector<HTMLImageElement>('[data-now]'); if (image?.dataset['now'] && !image.src) image.src = image.dataset['now']; };
    for (const name of ['pointerenter', 'focus', 'touchstart']) print.addEventListener(name, load, { passive: true, once: true });
  }

  // вкладка открылась в фоне: печать и нить ждут, пока на неё посмотрят
  if (document.hidden) document.body.classList.add('asleep');
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    if (document.body.classList.contains('asleep')) { document.body.classList.remove('asleep'); born = performance.now(); }
    wake();
  });
}
