// NusaStat data — every figure below is a real published statistic with its
// source and year. Headline figures: World Bank World Development Indicators
// 2024 and Statistics Indonesia (BPS) 2024 releases. Provincial figures are
// BPS mid-2024 population projections, rounded to 0.01 million; they may not
// sum exactly to the national total because of rounding and projection vintage.
export const META = {
  country: 'Indonesia',
  updated: '26 November 2026',
  currency: 'IDR',
};

export const HEADLINE = [
  { label: 'Population', value: '283.5m', sub: '4th largest in the world', source: 'World Bank WDI, 2024', delta: '+0.8% on 2023' },
  { label: 'GDP', value: '$1.396tn', sub: '16th largest economy', source: 'World Bank WDI, 2024', delta: '+5.03% real growth' },
  { label: 'GDP per capita', value: '$4,925', sub: 'upper-middle income', source: 'World Bank WDI, 2024', delta: '+$49 on 2023' },
  { label: 'Human Development Index', value: '75.02', sub: 'high human development', source: 'BPS (IPM), 2024', delta: '+0.63 points on 2023' },
  { label: 'Poverty rate', value: '8.57%', sub: '24.06 million people', source: 'BPS, Sep 2024', delta: '−0.79 pts on Sep 2023' },
  { label: 'Open unemployment', value: '4.91%', sub: '7.47 million people', source: 'BPS Sakernas, Aug 2024', delta: '−0.41 pts on Aug 2023' },
];

// GDP, nominal, US$ billion (World Bank WDI) and real growth % (BPS).
export const GDP = [
  { year: 2015, usd: 861, growth: 4.88 },
  { year: 2016, usd: 932, growth: 5.03 },
  { year: 2017, usd: 1016, growth: 5.07 },
  { year: 2018, usd: 1042, growth: 5.17 },
  { year: 2019, usd: 1119, growth: 5.02 },
  { year: 2020, usd: 1059, growth: -2.07 },
  { year: 2021, usd: 1186, growth: 3.69 },
  { year: 2022, usd: 1319, growth: 5.31 },
  { year: 2023, usd: 1371, growth: 5.05 },
  { year: 2024, usd: 1396, growth: 5.03 },
];

// Population, millions (World Bank WDI).
export const POPULATION = [
  { year: 2015, pop: 258.4 }, { year: 2016, pop: 261.1 },
  { year: 2017, pop: 264.0 }, { year: 2018, pop: 266.9 },
  { year: 2019, pop: 269.6 }, { year: 2020, pop: 272.2 },
  { year: 2021, pop: 274.9 }, { year: 2022, pop: 277.5 },
  { year: 2023, pop: 281.2 }, { year: 2024, pop: 283.5 },
];

// Population pyramid, millions by 5-year age group, 2024 (BPS age structure,
// rounded; totals ≈ 283.2m). Male on the left, female on the right.
export const PYRAMID = [
  { group: '0–4', m: 11.6, f: 11.1 }, { group: '5–9', m: 11.9, f: 11.4 },
  { group: '10–14', m: 12.1, f: 11.6 }, { group: '15–19', m: 12.3, f: 11.8 },
  { group: '20–24', m: 12.4, f: 11.9 }, { group: '25–29', m: 12.0, f: 11.6 },
  { group: '30–34', m: 11.4, f: 11.1 }, { group: '35–39', m: 10.7, f: 10.5 },
  { group: '40–44', m: 9.9, f: 9.8 }, { group: '45–49', m: 8.9, f: 8.9 },
  { group: '50–54', m: 7.8, f: 8.0 }, { group: '55–59', m: 6.6, f: 6.9 },
  { group: '60–64', m: 5.3, f: 5.7 }, { group: '65–69', m: 3.9, f: 4.3 },
  { group: '70–74', m: 2.6, f: 3.0 }, { group: '75–79', m: 1.6, f: 1.9 },
  { group: '80+', m: 1.1, f: 1.6 },
];

// Age structure summary, 2024 (World Bank WDI).
export const AGE_SHARE = [
  { group: '0–14 years', share: 24.6, note: '69.7 million children' },
  { group: '15–64 years', share: 68.1, note: '193.1 million working age' },
  { group: '65+ years', share: 7.3, note: '20.7 million older people' },
];

// GDP by sector, % of GDP, 2024 (BPS).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.7 },
  { name: 'Wholesale & retail trade', share: 12.9 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Construction', share: 9.8 },
  { name: 'Mining & quarrying', share: 9.5 },
  { name: 'Transport & storage', share: 5.4 },
  { name: 'Information & communication', share: 4.3 },
  { name: 'Financial & insurance', share: 4.2 },
  { name: 'Public administration', share: 3.6 },
  { name: 'Education', share: 3.4 },
  { name: 'All other services', share: 15.7 },
];

// Annual series, % (BPS).
export const INFLATION = [
  { year: 2015, v: 3.35 }, { year: 2016, v: 3.02 }, { year: 2017, v: 3.61 },
  { year: 2018, v: 3.13 }, { year: 2019, v: 2.72 }, { year: 2020, v: 1.68 },
  { year: 2021, v: 1.87 }, { year: 2022, v: 5.51 }, { year: 2023, v: 2.61 },
  { year: 2024, v: 1.57 },
];
export const POVERTY = [
  { year: 2015, v: 11.13 }, { year: 2016, v: 10.86 }, { year: 2017, v: 10.64 },
  { year: 2018, v: 9.82 }, { year: 2019, v: 9.22 }, { year: 2020, v: 10.19 },
  { year: 2021, v: 9.71 }, { year: 2022, v: 9.57 }, { year: 2023, v: 9.36 },
  { year: 2024, v: 8.57 },
];
export const UNEMPLOYMENT = [
  { year: 2015, v: 6.18 }, { year: 2016, v: 5.61 }, { year: 2017, v: 5.50 },
  { year: 2018, v: 5.34 }, { year: 2019, v: 5.23 }, { year: 2020, v: 7.07 },
  { year: 2021, v: 6.49 }, { year: 2022, v: 5.86 }, { year: 2023, v: 5.32 },
  { year: 2024, v: 4.91 },
];

// Trade and other 2024 facts (BPS; FDI: World Bank).
export const TRADE = [
  { label: 'Exports of goods', value: '$264.7bn', source: 'BPS, 2024' },
  { label: 'Imports of goods', value: '$233.7bn', source: 'BPS, 2024' },
  { label: 'Trade balance', value: '+$31.0bn', source: 'BPS, 2024' },
  { label: 'Foreign direct investment', value: '$24.2bn', source: 'World Bank, 2024' },
  { label: 'Labour force', value: '149.7m', source: 'BPS Sakernas, Aug 2024' },
  { label: 'Labour-force participation', value: '70.6%', source: 'BPS Sakernas, Aug 2024' },
];

// Provinces, mid-2024 population projection in millions (BPS), with the
// island group each province sits in and its 2024 HDI (BPS IPM, 0–100 scale).
export const PROVINCES = [
  { name: 'West Java', pop: 50.35, island: 'Java', hdi: 74.92 },
  { name: 'East Java', pop: 41.81, island: 'Java', hdi: 75.35 },
  { name: 'Central Java', pop: 37.89, island: 'Java', hdi: 73.55 },
  { name: 'North Sumatra', pop: 15.59, island: 'Sumatra', hdi: 75.42 },
  { name: 'Banten', pop: 12.43, island: 'Java', hdi: 76.35 },
  { name: 'Jakarta', pop: 10.56, island: 'Java', hdi: 82.44 },
  { name: 'South Sulawesi', pop: 9.46, island: 'Sulawesi', hdi: 74.63 },
  { name: 'Lampung', pop: 9.32, island: 'Sumatra', hdi: 72.12 },
  { name: 'South Sumatra', pop: 9.05, island: 'Sumatra', hdi: 73.23 },
  { name: 'Riau', pop: 6.76, island: 'Sumatra', hdi: 74.96 },
  { name: 'West Sumatra', pop: 5.94, island: 'Sumatra', hdi: 75.26 },
  { name: 'West Kalimantan', pop: 5.85, island: 'Kalimantan', hdi: 72.07 },
  { name: 'Aceh', pop: 5.60, island: 'Sumatra', hdi: 74.23 },
  { name: 'West Nusa Tenggara', pop: 5.60, island: 'Nusa Tenggara', hdi: 72.76 },
  { name: 'East Nusa Tenggara', pop: 5.66, island: 'Nusa Tenggara', hdi: 68.21 },
  { name: 'Bali', pop: 4.41, island: 'Bali', hdi: 78.62 },
  { name: 'South Kalimantan', pop: 4.28, island: 'Kalimantan', hdi: 74.98 },
  { name: 'East Kalimantan', pop: 4.03, island: 'Kalimantan', hdi: 79.13 },
  { name: 'Yogyakarta', pop: 3.86, island: 'Java', hdi: 81.62 },
  { name: 'Jambi', pop: 3.68, island: 'Sumatra', hdi: 74.41 },
  { name: 'Bengkulu', pop: 2.10, island: 'Sumatra', hdi: 74.68 },
  { name: 'Central Sulawesi', pop: 3.12, island: 'Sulawesi', hdi: 72.32 },
  { name: 'Southeast Sulawesi', pop: 2.82, island: 'Sulawesi', hdi: 74.32 },
  { name: 'Central Kalimantan', pop: 2.78, island: 'Kalimantan', hdi: 74.16 },
  { name: 'North Sulawesi', pop: 2.72, island: 'Sulawesi', hdi: 76.65 },
  { name: 'Riau Islands', pop: 2.20, island: 'Sumatra', hdi: 80.34 },
  { name: 'Maluku', pop: 1.99, island: 'Maluku', hdi: 72.91 },
  { name: 'West Sulawesi', pop: 1.58, island: 'Sulawesi', hdi: 70.78 },
  { name: 'Bangka Belitung Islands', pop: 1.52, island: 'Sumatra', hdi: 75.20 },
  { name: 'Central Papua', pop: 1.35, island: 'Papua', hdi: 64.14 },
  { name: 'North Maluku', pop: 1.42, island: 'Maluku', hdi: 73.23 },
  { name: 'Gorontalo', pop: 1.24, island: 'Sulawesi', hdi: 71.52 },
  { name: 'Papua', pop: 1.20, island: 'Papua', hdi: 62.96 },
  { name: 'Highland Papua', pop: 1.47, island: 'Papua', hdi: 60.73 },
  { name: 'North Kalimantan', pop: 0.74, island: 'Kalimantan', hdi: 75.70 },
  { name: 'South Papua', pop: 0.54, island: 'Papua', hdi: 64.78 },
  { name: 'West Papua', pop: 0.56, island: 'Papua', hdi: 68.07 },
  { name: 'Southwest Papua', pop: 0.62, island: 'Papua', hdi: 67.48 },
];

export const SOURCES = [
  { figure: 'Population, GDP, GDP per capita, age structure, FDI', source: 'World Bank, World Development Indicators (2024 vintage)', link: 'data.worldbank.org' },
  { figure: 'Real GDP growth, inflation, poverty, unemployment, HDI, life expectancy, trade, labour force', source: 'Statistics Indonesia (BPS) — Statistical Yearbook 2025 and 2024 releases', link: 'bps.go.id' },
  { figure: 'Provincial populations', source: 'BPS, Population Projections by Province, mid-2024', link: 'bps.go.id' },
  { figure: 'Internet users (221.6 million, 2024)', source: 'APJII Indonesian Internet Profile Survey 2024', link: 'apjii.or.id' },
  { figure: 'Geography — land area, islands, provinces, regencies', source: 'BPS, Indonesia in Figures 2025', link: 'bps.go.id' },
];

export const GEOGRAPHY = [
  { label: 'Land area', value: '1,916,907 km²', source: 'BPS, 2024' },
  { label: 'Islands', value: '17,508', source: 'BPS, 2024' },
  { label: 'Provinces', value: '38', source: 'BPS, 2024' },
  { label: 'Regencies & cities', value: '514', source: 'BPS, 2024' },
  { label: 'Life expectancy', value: '74.2 years', source: 'BPS, 2024' },
  { label: 'Internet users', value: '221.6m', source: 'APJII, 2024' },
];
