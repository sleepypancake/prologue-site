import type { SiteText } from '../types';
import { armenianWedding } from './armenian-wedding';
import { common } from './common';
import { forPlanners } from './for-planners';
import { gardenCollection } from './garden-collection';
import { home } from './home';
import { lakeSevan } from './lake-sevan';
import { normandyGallery } from './normandy-gallery';
import { normandyGarden } from './normandy-garden';
import { tsaghkadzorWinter } from './tsaghkadzor-winter';
import { weddingWebsite } from './wedding-website';
import { work } from './work';

export const en = {
  common,
  home,
  'wedding-website': weddingWebsite,
  'armenian-wedding': armenianWedding,
  'for-planners': forPlanners,
  work,
  'tsaghkadzor-winter': tsaghkadzorWinter,
  'garden-collection': gardenCollection,
  'lake-sevan': lakeSevan,
  'normandy-garden': normandyGarden,
  'normandy-gallery': normandyGallery,
} satisfies SiteText;
