/**
 * Письма с сайта → Telegram. Здесь правила без сети: что принять и как это выглядит в чате.
 * Файл общий для сервиса (`server.ts`) и для `pnpm dev`. Ничего не хранит и не пишет в журнал.
 */
const LIMITS = { email: 200, date: 10, names: 120, place: 160, wishes: 2000, studio: 160, city: 120, note: 1000 } as const;
const CHOICES = {
  design: { dusk: 'Garden Dusk', mist: 'Garden Mist', night: 'Garden Night', help: 'просят помочь выбрать' },
  package: { ready: 'ready to wear, $100', made: 'на заказ, от $250', full: 'full editorial, от $1000', help: 'пока не знают' },
  kind: { planners: 'организаторы', venue: 'площадка', stationers: 'полиграфия', florists: 'флористы', other: 'другое' },
  season: { few: 'одна-две', ten: 'до десяти', more: 'больше десяти' },
  lang: { en: 'английский', ru: 'русский', hy: 'армянский' },
} as const;

const EMAIL = /^[^\s@,;<>()"]+@[^\s@,;<>()"]+\.[^\s@,;<>()".]{2,}$/;
/** Управляющие и невидимые символы, которыми прячут текст или переворачивают строку. */
const HIDDEN = /[\u0000-\u0009\u000b-\u001f\u007f\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;

export type Checked = { ok: true; message: string } | { ok: false; status: 400 | 422; reason: string };

export function readLetter(form: URLSearchParams): Checked {
  const field = (name: keyof typeof LIMITS): string => (form.get(name) ?? '').replaceAll('\r\n', '\n').replace(HIDDEN, '').trim().slice(0, LIMITS[name]);
  const choice = (name: keyof typeof CHOICES): string => {
    const known: Record<string, string> = CHOICES[name];
    const value = form.get(name) ?? '';
    return Object.hasOwn(known, value) ? known[value]! : '';
  };

  // Поле `website` спрятано от людей: заполняют его только роботы.
  if (form.get('website')) return { ok: false, status: 422, reason: 'robot' };
  const email = field('email');
  if (!EMAIL.test(email)) return { ok: false, status: 400, reason: 'email' };

  const date = /^\d{4}-\d{2}-\d{2}$/.test(field('date')) ? field('date').split('-').reverse().join('.') : '';
  const page = /^\/[a-z0-9/-]{0,80}$/.test(form.get('page') ?? '') ? form.get('page')! : '';
  const line = (name: string, value: string): string => (value ? `${name}: ${value.replaceAll('\n', ' ')}` : '');
  const wishes = field('wishes');
  const agency = form.get('form') === 'partner';
  const about = agency
    ? [line('Кто', field('studio')), line('Где', field('city')), line('Чем занимаются', choice('kind')), line('Свадеб за сезон', choice('season'))]
    : [line('Имена', field('names')), line('Дата', date || 'ещё не решили'), line('Место', field('place')), line('Дизайн', choice('design')), line('Пакет', choice('package'))];
  const rows = [line('Почта', email), ...about, line('Язык', choice('lang')), line('Страница', page)].filter(Boolean);
  const note = agency ? field('note') : wishes;
  return { ok: true, message: [agency ? 'Карточка от агентства' : 'Новое письмо с сайта', rows.join('\n'), note].filter(Boolean).join('\n\n') };
}

/** Не больше `each` писем с одного адреса и `total` со всех за своё время. Адреса живут только в памяти. */
export function limiter(each = 5, eachMs = 10 * 60_000, total = 60, totalMs = 60 * 60_000): (from: string, now?: number) => boolean {
  const seen = new Map<string, number[]>();
  let all: number[] = [];
  return (from, now = Date.now()) => {
    all = all.filter((time) => now - time < totalMs);
    for (const [key, times] of seen) {
      const fresh = times.filter((time) => now - time < eachMs);
      if (fresh.length) seen.set(key, fresh);
      else seen.delete(key);
    }
    const mine = seen.get(from) ?? [];
    if (mine.length >= each || all.length >= total) return false;
    seen.set(from, [...mine, now]);
    all.push(now);
    return true;
  };
}
