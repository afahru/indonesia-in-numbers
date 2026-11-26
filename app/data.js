// All figures are from Statistics Indonesia (BPS) publications, as reported
// in BPS releases and BPS-based tables. Years are calendar years unless noted.

export const INDICATORS = [
  { label: 'Population', value: '284.4 million', note: 'Mid-2025 projection' },
  { label: 'GDP', value: 'IDR 22,139 trillion', note: 'Nominal, 2024' },
  { label: 'GDP per capita', value: 'USD 4,960', note: '2024' },
  { label: 'Unemployment', value: '4.76%', note: 'February 2025' },
  { label: 'Poverty rate', value: '8.25%', note: 'September 2025' },
  { label: 'Inflation', value: '2.92%', note: 'Annual, 2025' },
];

// Population in millions, BPS projection series.
export const POPULATION_SERIES = [
  { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
  { year: 2025, value: 284.4 },
];

// Real GDP growth, percent year on year, BPS.
export const GDP_GROWTH = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];

// Nominal GDP in IDR trillion and GDP per capita in USD, BPS.
export const GDP_TABLE = [
  { year: 2020, nominal: 15434.2, perCapita: 3870, growth: -2.07 },
  { year: 2021, nominal: 16976.7, perCapita: 4350, growth: 3.70 },
  { year: 2022, nominal: 19588.1, perCapita: 4784, growth: 5.31 },
  { year: 2023, nominal: 20892.4, perCapita: 4919, growth: 5.05 },
  { year: 2024, nominal: 22139.0, perCapita: 4960, growth: 5.03 },
];

// Population by province, mid-2025, millions, with density per sq km, BPS-based.
export const PROVINCES = [
  { name: 'West Java', population: 50.76, density: 1370 },
  { name: 'East Java', population: 42.09, density: 876 },
  { name: 'Central Java', population: 38.23, density: 1113 },
  { name: 'North Sumatra', population: 15.79, density: 218 },
  { name: 'Banten', population: 12.54, density: 1341 },
  { name: 'Jakarta', population: 10.68, density: 16155 },
  { name: 'South Sulawesi', population: 9.63, density: 206 },
  { name: 'Lampung', population: 9.52, density: 284 },
  { name: 'South Sumatra', population: 8.93, density: 103 },
  { name: 'Riau', population: 6.81, density: 76 },
];

// Open unemployment rate, percent, BPS (August survey, except Feb 2025).
export const UNEMPLOYMENT = [
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
  { year: 2025, value: 4.76 },
];

export const EMPLOYMENT = [
  { label: 'Labour force', value: '153.05 million', note: '2025' },
  { label: 'Employed', value: '145.77 million', note: '2025' },
  { label: 'Unemployed', value: '7.28 million', note: '2025' },
  { label: 'Average wage', value: 'IDR 3.04 million', note: 'Per month, Aug 2025' },
];

// Consumer price inflation, annual percent, BPS.
export const INFLATION = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
  { year: 2025, value: 2.92 },
];
