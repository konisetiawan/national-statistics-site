export const years = [2020, 2021, 2022, 2023, 2024];
export const population = [270.2, 273.9, 277.7, 281.6, 283.5];
export const gdpGrowth = [-2.07, 3.70, 5.31, 5.05, 5.03];
export const inflation = [1.68, 1.87, 5.51, 2.61, 1.57];
export const unemployment = [7.07, 6.49, 5.86, 5.32, 4.91];
export const poverty = [10.19, 10.14, 9.57, 9.36, 8.57];
export const gdpSectors = [
  { name: 'Services', value: 45.2, color: '#0d7770' },
  { name: 'Industry', value: 39.5, color: '#e8a33d' },
  { name: 'Agriculture', value: 12.5, color: '#76a88d' },
  { name: 'Other', value: 2.8, color: '#d8d2c6' },
];
export const provinces = [
  { name: 'Jawa Barat', population: 49.9, island: 'Java' },
  { name: 'Jawa Timur', population: 41.8, island: 'Java' },
  { name: 'Jawa Tengah', population: 37.9, island: 'Java' },
  { name: 'Sumatera Utara', population: 15.6, island: 'Sumatra' },
  { name: 'Banten', population: 12.4, island: 'Java' },
  { name: 'DKI Jakarta', population: 10.6, island: 'Java' },
  { name: 'Sulawesi Selatan', population: 9.5, island: 'Sulawesi' },
  { name: 'Lampung', population: 9.4, island: 'Sumatra' },
  { name: 'Sumatera Selatan', population: 8.9, island: 'Sumatra' },
  { name: 'Riau', population: 6.9, island: 'Sumatra' },
];
// Approximate population by five-year age band, in millions; male and female totals are 140.5M and 143.0M.
export const ageBands = [
  { age: '0–4', male: 12.0, female: 11.3 }, { age: '5–9', male: 12.1, female: 11.6 },
  { age: '10–14', male: 12.1, female: 11.5 }, { age: '15–19', male: 12.2, female: 11.6 },
  { age: '20–24', male: 12.1, female: 11.6 }, { age: '25–29', male: 11.9, female: 11.7 },
  { age: '30–34', male: 11.4, female: 11.5 }, { age: '35–39', male: 10.8, female: 11.2 },
  { age: '40–44', male: 9.9, female: 10.3 }, { age: '45–49', male: 8.9, female: 9.4 },
  { age: '50–54', male: 7.7, female: 8.3 }, { age: '55–59', male: 6.4, female: 7.1 },
  { age: '60–64', male: 5.1, female: 5.7 }, { age: '65–69', male: 3.5, female: 4.2 },
  { age: '70–74', male: 2.2, female: 2.9 }, { age: '75–79', male: 1.1, female: 1.7 },
  { age: '80+', male: 1.1, female: 1.4 },
];
export const snapshotByYear = years.map((year, i) => ({ year, population: population[i], growth: gdpGrowth[i] }));
export const overviewStats = [
  { label: 'Life expectancy', value: '74.0', unit: 'years', icon: '↗' },
  { label: 'Median age', value: '30.4', unit: 'years', icon: '◷' },
  { label: 'Poverty rate', value: '8.57', unit: '%', icon: '↓' },
  { label: 'Human development', value: '75.02', unit: 'HDI', icon: '✳' },
];
