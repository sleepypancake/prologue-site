import type { SiteText } from '../types';
import { armenianWedding } from './armenian-wedding';
import { common } from './common';
import { documents } from './documents';
import { forPlanners } from './for-planners';
import { garden } from './garden';
import { gardenCollection } from './garden-collection';
import { gardenMist } from './garden-mist';
import { gardenNight } from './garden-night';
import { home } from './home';
import { lakeSevan } from './lake-sevan';
import { letter } from './letter';
import { normandyGallery } from './normandy-gallery';
import { normandyGarden } from './normandy-garden';
import { prices } from './prices';
import { prologueStudio } from './prologue-studio';
import { readyToWear } from './ready-to-wear';
import { stories } from './stories';
import { tsaghkadzorWinter } from './tsaghkadzor-winter';
import { weddingWebsite } from './wedding-website';
import { work } from './work';

export const hy = {
  common,
  letter,
  home,
  prices,
  garden,
  'ready-to-wear': readyToWear,
  'wedding-website': weddingWebsite,
  'armenian-wedding': armenianWedding,
  'for-planners': forPlanners,
  'prologue-studio': prologueStudio,
  documents: documents.shared,
  privacy: documents.privacy,
  consent: documents.consent,
  terms: documents.terms,
  stories,
  work,
  'tsaghkadzor-winter': tsaghkadzorWinter,
  'garden-collection': gardenCollection,
  'garden-mist': gardenMist,
  'garden-night': gardenNight,
  'lake-sevan': lakeSevan,
  'normandy-garden': normandyGarden,
  'normandy-gallery': normandyGallery,
} satisfies SiteText;
