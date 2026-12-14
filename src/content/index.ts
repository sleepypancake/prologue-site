import type { Lang } from '../i18n';
import { en } from './en';
import { hy } from './hy';
import { ru } from './ru';
import type { SiteText } from './types';

export const content: Record<Lang, SiteText> = { en, ru, hy };
