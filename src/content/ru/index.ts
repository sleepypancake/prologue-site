import type { SiteText } from '../types';
import { armenianWedding } from './armenian-wedding';
import { common } from './common';
import { forPlanners } from './for-planners';
import { home } from './home';
import { lakeSevan } from './lake-sevan';
import { normandyGallery } from './normandy-gallery';
import { normandyGarden } from './normandy-garden';
import { weddingWebsite } from './wedding-website';
import { work } from './work';

export const ru = {
  common,
  home,
  'wedding-website': weddingWebsite,
  'armenian-wedding': armenianWedding,
  'for-planners': forPlanners,
  work,
  'lake-sevan': lakeSevan,
  'normandy-garden': normandyGarden,
  'normandy-gallery': normandyGallery,
} satisfies SiteText;
