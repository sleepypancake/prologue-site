/** Общее для всех языков. Кнопка связи без адреса на сайте не показывается. */
export const contacts: Record<'instagram' | 'whatsapp' | 'telegram', string | null> = {
  instagram: 'https://instagram.com/prologue.invites',
  whatsapp: null, // нужен номер от владелицы
  telegram: null, // нужно имя от владелицы
};

/**
 * Куда уходят письма с формы: адрес сервиса из `letters/`, например
 * 'https://….up.railway.app/letter'. Пока здесь `null`, выкладка останавливается.
 */
export const lettersUrl: string | null = null;

export const instagramHandle = '@prologue.invites';
export const storeUrl = 'https://prologueinvites.store';

/**
 * Прежние армянские тексты проверены носителем языка (2026-12-15). Тексты дизайна «Архив» новые
 * и ещё не проверены, поэтому страницы `/hy/` пока не попадают в сборку. После проверки вернуть true.
 */
export const armenianChecked: boolean = false;

/** Для разметки поиска. Та же цена написана словами в `src/content/`. */
export const priceFrom = 250;
/** Три пакета в том же порядке, что на странице цен. */
export const prices = [100, 250, 1000] as const;

/** Когда менялись страницы о данных, согласии и условиях. */
export const documentsUpdated = '2026-12-23';

/** Дата записи роликов в `public/video/`. */
export const videosRecorded = '2026-12-15';
