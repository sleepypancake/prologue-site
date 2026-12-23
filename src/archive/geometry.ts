/**
 * Геометрия дизайна «Архив». Все числа — в точках макета: 1280 в ширину на компьютере,
 * 390 на телефоне. В стили они попадают через `u()`: 10 точек = 1rem, а размер rem
 * подстраивается под ширину экрана (см. `archive.css`).
 */
export type Point = readonly [number, number];
/** Место блока: слева, сверху, ширина. */
export type Spot = readonly [number, number, number?];

export const u = (value: number): string => `${Math.round(value * 100) / 1000}rem`;

/** Переменные стиля для двух раскладок: `--x` для компьютера, `--mx` для телефона. */
export const vars = (values: Record<string, readonly [number | undefined, number | undefined]>): string =>
  Object.entries(values)
    .map(([name, [d, m]]) => `--${name}:${d === undefined ? 'auto' : u(d)};--m${name}:${m === undefined ? 'auto' : u(m)}`)
    .join(';');

export interface Bow {
  x: number;
  y: number;
  size: number;
}

export interface Segment {
  points: readonly Point[];
  height: number;
  dots?: readonly Point[];
  bow?: Bow;
}

export interface DrawnSegment extends Segment {
  path: string;
}

const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const distance = (a: Point, b: Point): number => Math.hypot(a[0] - b[0], a[1] - b[1]);
const near = (list: readonly Point[], index: number): Point => list[Math.max(0, Math.min(list.length - 1, index))]!;
const point = ([x, y]: Point): string => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** Плавная линия через опорные точки: лёгкая дрожь руки, без изломов. */
function curve(points: readonly Point[], seed: number, start?: Point, end?: Point): string {
  const rnd = random(seed);
  const jitter = () => (rnd() - 0.5) * 3.8;
  const last = points.length - 1;
  const slope = points.map((_, i): Point => {
    if (i === 0 && start) return start;
    if (i === last && end) return end;
    const [a, b] = [near(points, i - 1), near(points, i + 1)];
    const half = i === 0 || i === last ? 1 : 2;
    return [(b[0] - a[0]) / half, (b[1] - a[1]) / half];
  });
  const line: Point[] = [];
  const parts: number[] = [];
  for (let i = 0; i < last; i++) {
    const [p, q, v, w] = [points[i]!, points[i + 1]!, slope[i]!, slope[i + 1]!];
    const count = Math.max(2, Math.round(distance(p, q) / 38));
    parts.push(count);
    for (let k = 0; k < count; k++) {
      const t = k / count;
      const [a, b, c, d] = [2 * t ** 3 - 3 * t * t + 1, t ** 3 - 2 * t * t + t, 3 * t * t - 2 * t ** 3, t ** 3 - t * t];
      const axis = (n: 0 | 1) => a * p[n] + b * v[n] + c * q[n] + d * w[n] + (k ? jitter() : 0);
      line.push([axis(0), axis(1)]);
    }
  }
  line.push(points[last]!);
  let path = `M${point(line[0]!)}`;
  for (let i = 0; i < line.length - 1; i++) {
    const [a, b, c, d] = [near(line, i - 1), near(line, i), near(line, i + 1), near(line, i + 2)];
    const first = slope[0]!, final = slope[last]!;
    const c1: Point = i === 0 ? [b[0] + first[0] / 3 / parts[0]!, b[1] + first[1] / 3 / parts[0]!] : [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const c2: Point =
      i === line.length - 2
        ? [c[0] - final[0] / 3 / parts.at(-1)!, c[1] - final[1] / 3 / parts.at(-1)!]
        : [c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6];
    path += ` C${point(c1)} ${point(c2)} ${point(c)}`;
  }
  return path;
}

/** Бант: шесть кривых из узла, вторым концом наружу. */
const bowTail = ({ x, y, size }: Bow): string =>
  [
    [-50, 62, -24, 32, 0, 0], [30, -40, 98, -80, 115, -48], [127, -16, 60, 1, 0, 0],
    [-60, -1, -129, -10, -117, -46], [-103, -80, -32, -42, 0, 0], [22, 29, 42, 48, 78, 62],
  ].map((c) => ` C${[0, 2, 4].map((i) => point([x + c[i]! * size, y + c[i + 1]! * size])).join(' ')}`).join('');

/**
 * Отрезки нити соседних блоков сходятся под одним углом, поэтому стыка не видно.
 * Порядок отрезков — порядок на странице; место с разрывом нити определяется само.
 */
export function drawThread(segments: readonly Segment[], seed = 1): DrawnSegment[] {
  const all = segments.map((segment) => ({
    ...segment,
    points: segment.bow ? [...segment.points, [segment.bow.x - 70 * segment.bow.size, segment.bow.y + 60 * segment.bow.size] as Point] : segment.points,
  }));
  const joint = (a?: Segment, b?: Segment): Point | undefined => {
    if (!a || !b) return undefined;
    const [end, start] = [a.points.at(-1)!, b.points[0]!];
    if (end[1] !== a.height || start[1] !== 0 || Math.abs(end[0] - start[0]) > 1) return undefined;
    const [before, after] = [a.points.at(-2)!, b.points[1]!];
    const v: Point = [after[0] - before[0], after[1] + a.height - before[1]];
    const n = Math.hypot(...v);
    return [v[0] / n, v[1] / n];
  };
  const scaled = (v: Point | undefined, length: number): Point | undefined => v && [v[0] * length, v[1] * length];
  return all.map((segment, i) => {
    const p = segment.points;
    const start = scaled(joint(all[i - 1], segment), distance(p[0]!, p[1]!));
    const end: Point | undefined = segment.bow ? [150 * segment.bow.size, 10] : scaled(joint(segment, all[i + 1]), distance(p.at(-1)!, p.at(-2)!));
    return { ...segment, path: curve(p, seed * 97 + i, start, end) + (segment.bow ? bowTail(segment.bow) : '') };
  });
}

/** Бирка со срезанными верхними углами, все углы мягкие. */
export function tagShape(w: number, h: number, corner: number, radius: number): string {
  const p: Point[] = [[corner, 0], [w - corner, 0], [w, corner], [w, h], [0, h], [0, corner]];
  const toward = (from: Point, to: Point): Point => {
    const k = radius / distance(from, to);
    return [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k];
  };
  return `${p.map((c, i) => `${i ? 'L' : 'M'}${point(toward(c, p.at(i - 1)!))} Q${point(c)} ${point(toward(c, p[(i + 1) % 6]!))}`).join(' ')}Z`;
}

/** Вкладка папки с прорезями по бокам. */
export const tabShape = (r: number, h: number): string =>
  `M0 ${h} C14 ${h} 16 ${h - 8} 20 ${h - 20} L30 16 C34 4 40 0 54 0 L${r - 54} 0 C${r - 40} 0 ${r - 34} 4 ${r - 30} 16 L${r - 20} ${h - 20} C${r - 16} ${h - 8} ${r - 14} ${h} ${r} ${h} Z`;

/** Язычок красной папки с третьим пакетом. */
export const fileTab = (w: number, h: number): string =>
  `M0 ${h} L0 14 C0 4 6 0 16 0 L${w - 50} 0 C${w - 36} 0 ${w - 30} 4 ${w - 26} 14 L${w - 16} ${h - 14} C${w - 12} ${h - 4} ${w - 8} ${h} ${w} ${h} Z`;

/** Именованные блоки страницы → их отрезки нити, в том же порядке. */
export function threads<K extends string>(parts: Record<K, Segment>, seed: number): Record<K, DrawnSegment> {
  const drawn = drawThread(Object.values(parts), seed);
  return Object.fromEntries(Object.keys(parts).map((name, i) => [name, drawn[i]!])) as Record<K, DrawnSegment>;
}

/** Лист с неровным краем, в долях листа. `torn` — глубина рваного низа в точках. */
export function deckle(w: number, h: number, seed: number, jag = 1.4, torn = 0): string {
  const rnd = random(seed);
  const [across, down] = [Math.round(w / 9), Math.round(h / 9)];
  const list: Point[] = [];
  for (let i = 0; i < across; i++) list.push([(i * w) / across, rnd() * jag]);
  for (let i = 0; i < down; i++) list.push([w - rnd() * jag, (i * h) / down]);
  let depth = 0;
  for (let i = 0; i < across; i++) {
    depth = torn ? Math.max(0, Math.min(torn, depth + (rnd() - 0.5) * torn * 1.1)) : rnd() * jag;
    list.push([w - (i * w) / across, h - depth]);
  }
  for (let i = 0; i < down; i++) list.push([rnd() * jag, h - (i * h) / down]);
  return `polygon(${list.map(([x, y]) => `${((x / w) * 100).toFixed(2)}% ${((y / h) * 100).toFixed(2)}%`).join(',')})`;
}

/** Именная бирка сбоку: слева клин с дырочкой. */
/** Ткани образцов по порядку: глянцевые чередуются с матовыми. */
type Cloth = 'satin' | 'satin-soft' | 'matte' | 'linen';
export const cloths: readonly Cloth[] = ['satin', 'matte', 'satin-soft', 'matte'];
/** Саду к лицу лён. */
export const gardenCloths: readonly Cloth[] = ['satin', 'linen', 'satin-soft', 'matte'];
export const nameShape = (w: number, h: number): string =>
  `M22 0 H${w - 6} Q${w} 0 ${w} 6 V${h - 6} Q${w} ${h} ${w - 6} ${h} H22 L0 ${h - 20} V20 Z`;
