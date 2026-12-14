/** Общее для всех языков. Кнопка связи без адреса на сайте не показывается. */
export const contacts: Record<'instagram' | 'whatsapp' | 'telegram', string | null> = {
  instagram: 'https://instagram.com/prologue.invites',
  whatsapp: null, // нужен номер от владелицы
  telegram: null, // нужно имя от владелицы
};

export const instagramHandle = '@prologue.invites';
export const storeUrl = 'https://prologueinvites.store';

/** Переключить на true, когда носитель языка проверит армянские тексты. */
export const armenianChecked: boolean = false;

/** Для разметки поиска. Та же цена написана словами в `src/content/`. */
export const priceFrom = 250;

/** Дата записи роликов в `public/video/`. */
export const videosRecorded = '2026-12-15';
