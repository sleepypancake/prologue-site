/// <reference types="node" />
/**
 * Таблица для носителя армянского: русский текст и армянский рядом.
 * `pnpm review:hy` → `review/armenian-texts.csv` (открывается в Excel, Numbers, Google Sheets).
 */
import { mkdirSync, writeFileSync } from 'node:fs';

const files: Record<string, string> = {
  common: 'Общие подписи и кнопки',
  letter: 'Письмо-форма',
  home: 'Главная',
  prices: 'Цены',
  'ready-to-wear': 'Магазин ready to wear',
  garden: 'Garden, общие надписи',
  'wedding-website': 'Свадебный сайт',
  'armenian-wedding': 'Армянская свадьба',
  'for-planners': 'Организаторам',
  'prologue-studio': 'Prologue Studio',
  documents: 'Данные, согласие, условия',
  stories: 'Истории, общие надписи',
  work: 'Все истории',
  'tsaghkadzor-winter': 'Проект «Цахкадзор, зима»',
  'garden-collection': 'Проект «Коллекция Garden»',
  'garden-mist': 'Проект «Garden Mist»',
  'garden-night': 'Проект «Garden Night»',
  'lake-sevan': 'Проект «Севан»',
  'normandy-garden': 'Проект «Сад»',
  'normandy-gallery': 'Проект «Галерея»',
};

const load = async (lang: string, file: string): Promise<unknown> =>
  Object.values(await import(`../src/content/${lang}/${file}.ts`))[0];

const flatten = (value: unknown, path: string, out: Map<string, string>): Map<string, string> => {
  if (typeof value === 'string') out.set(path, value);
  else if (value && typeof value === 'object')
    for (const [key, item] of Object.entries(value)) flatten(item, path ? `${path}.${key}` : key, out);
  return out;
};

const cell = (text: string): string => `"${text.replaceAll('"', '""')}"`;

const rows = [['Страница', 'Где (не менять)', 'По-русски', 'По-армянски', 'Исправленный вариант']];
for (const [file, title] of Object.entries(files)) {
  const russian = flatten(await load('ru', file), '', new Map());
  const armenian = flatten(await load('hy', file), '', new Map());
  for (const [key, text] of armenian) {
    // Строки без армянских букв (цены в цифрах, названия форматов) проверять нечего.
    if (/\p{Script=Armenian}/u.test(text)) rows.push([title, `${file}:${key}`, russian.get(key) ?? '', text, '']);
  }
}

mkdirSync('review', { recursive: true });
// BOM нужен, чтобы Excel не испортил армянские и русские буквы.
writeFileSync('review/armenian-texts.csv', '﻿' + rows.map((row) => row.map(cell).join(',')).join('\r\n') + '\r\n');
console.log(`review/armenian-texts.csv: ${rows.length - 1} строк`);
