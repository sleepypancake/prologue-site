/** Общее для всех языков. Кнопка связи без адреса на сайте не показывается. */
export const contacts: Record<'instagram' | 'whatsapp' | 'telegram', string | null> = {
  instagram: 'https://instagram.com/prologue.invites',
  whatsapp: null, // нужен номер от владелицы
  telegram: null, // нужно имя от владелицы
};

/** Куда уходят письма с формы: сервис из `letters/` на Railway. Без адреса выкладка останавливается. */
export const lettersUrl: string | null = 'https://prologue-site-production.up.railway.app/letter';

export const instagramHandle = '@prologue.invites';

/**
 * Армянские тексты дизайна «Архив» одобрены владелицей 2026-12-23, носитель языка перечитает их ещё
 * раз после выкладки. С `false` страницы `/hy/` не попадают в сборку.
 */
export const armenianChecked: boolean = true;

/** Для разметки поиска: три пакета в том же порядке, что на странице цен. Те же цены словами — в `src/content/`. */
export const prices = [100, 250, 1000] as const;

/** Когда менялись страницы о данных, согласии и условиях. */
export const documentsUpdated = '2026-12-23';

/** Дата записи роликов в `public/video/`. */
export const videosRecorded = '2026-12-15';
