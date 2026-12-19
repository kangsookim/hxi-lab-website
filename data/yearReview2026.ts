// Year-end review snapshot: 18 December 2026. See the methodology on the page.
export const YEAR_REVIEW_URL = '/news/2026-year-in-review/';

export const publicationTypes = [
  { key: 'journal', label: 'Journal articles & preprints', short: 'Journal / Preprint', color: '#2874c6' },
  { key: 'conference', label: 'Conference papers', short: 'Conference', color: '#43a9d7' },
  { key: 'workshop', label: 'Workshop papers', short: 'Workshop', color: '#7265be' },
  { key: 'poster', label: 'Posters / extended abstracts', short: 'Poster / EA', color: '#a4b2c5' },
] as const;

export type PublicationType = typeof publicationTypes[number]['key'];
export const publicationTrend = [
  { year: 2022, journal: 3, conference: 1, workshop: 1, poster: 0 },
  { year: 2023, journal: 3, conference: 2, workshop: 3, poster: 2 },
  { year: 2024, journal: 2, conference: 6, workshop: 3, poster: 5 },
  { year: 2025, journal: 8, conference: 5, workshop: 9, poster: 3 },
  { year: 2026, journal: 15, conference: 4, workshop: 10, poster: 3 },
];
export type YearEntry = typeof publicationTrend[number];
export const yearTotal = (row: YearEntry) => publicationTypes.reduce((n, type) => n + row[type.key], 0);
export const fiveYearTotal = publicationTrend.reduce((n, row) => n + yearTotal(row), 0);
export const latestTotal = yearTotal(publicationTrend[4]);
export const yearGrowth = Math.round((latestTotal / yearTotal(publicationTrend[3]) - 1) * 100);
