/** Общее для всех языков. Кнопка связи без адреса на сайте не показывается. */
export const contacts: Record<'instagram' | 'whatsapp' | 'telegram', string | null> = {
  instagram: 'https://instagram.com/prologue.invites',
  whatsapp: null, // нужен номер от владелицы
  telegram: null, // нужно имя от владелицы
};

export const instagramHandle = '@prologue.invites';
export const storeUrl = 'https://prologueinvites.store';

/**
 * Армянские тексты проверены носителем языка (подтверждено владелицей 2026-12-15).
 * Если их перепишут и не проверят, вернуть false: страницы `/hy/` не попадут в сборку.
 */
export const armenianChecked: boolean = true;

/** Для разметки поиска. Та же цена написана словами в `src/content/`. */
export const priceFrom = 250;

/** Дата записи роликов в `public/video/`. */
export const videosRecorded = '2026-12-15';
