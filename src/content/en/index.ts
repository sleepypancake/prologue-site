import type { SiteText } from '../types';
import { armenianWedding } from './armenian-wedding';
import { common } from './common';
import { forPlanners } from './for-planners';
import { gardenCollection } from './garden-collection';
import { gardenMist } from './garden-mist';
import { gardenNight } from './garden-night';
import { home } from './home';
import { lakeSevan } from './lake-sevan';
import { normandyGallery } from './normandy-gallery';
import { normandyGarden } from './normandy-garden';
import { prices } from './prices';
import { tsaghkadzorWinter } from './tsaghkadzor-winter';
import { weddingWebsite } from './wedding-website';
import { work } from './work';

export const en = {
  common,
  home,
  prices,
  'wedding-website': weddingWebsite,
  'armenian-wedding': armenianWedding,
  'for-planners': forPlanners,
  work,
  'tsaghkadzor-winter': tsaghkadzorWinter,
  'garden-collection': gardenCollection,
  'garden-mist': gardenMist,
  'garden-night': gardenNight,
  'lake-sevan': lakeSevan,
  'normandy-garden': normandyGarden,
  'normandy-gallery': normandyGallery,
} satisfies SiteText;
