/**
 * Всё о проекте, что не зависит от языка. Новый проект — запись здесь, кадры
 * `src/assets/screens/<имя>-1..6.jpg`, видео и по файлу текста на язык.
 */
import gallery from './assets/covers/gallery.jpg';
import garden from './assets/covers/garden.jpg';
import sevan from './assets/covers/sevan.jpg';

export const projects = {
  'lake-sevan': {
    key: 'sevan',
    video: 'sevan',
    cover: sevan,
    kind: 'demo',
    tint: '#c9d6e2',
    palette: ['#6e8fc0', '#e8cf6a', '#7f8b66', '#f5f2ea'],
  },
  'normandy-garden': {
    key: 'garden',
    video: 'garden',
    cover: garden,
    kind: 'concept',
    tint: '#d9ddd0',
    palette: ['#3c4830', '#7f8676', '#9d7f49', '#f9f2e2'],
  },
  'normandy-gallery': {
    key: 'gallery',
    video: 'gallery',
    cover: gallery,
    kind: 'concept',
    tint: '#e6dac8',
    palette: ['#9d7f49', '#3c4830', '#421e22', '#f9f2e2'],
  },
} as const;

export type ProjectId = keyof typeof projects;
export const projectIds = Object.keys(projects) as ProjectId[];
