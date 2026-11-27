// NusaStat data — real published figures for Indonesia, each labelled with
// its year and source. Population and macro figures: Badan Pusat Statistik
// (BPS, Statistics Indonesia). Human development: BPS / UNDP. Trade: BPS.
// Provincial populations are 2024 mid-year estimates, rounded to 0.1 million.

export const COUNTRY = {
  name: "Indonesia",
  tagline: "National statistics, open to everyone",
  updated: "November 2026",
  sources: "Badan Pusat Statistik (BPS) · Bank Indonesia · UNDP",
};

export const HEADLINE = [
  { key: "population", label: "Population", value: "281.6m", sub: "2024 estimate · BPS", detail: "The world's fourth most populous country." },
  { key: "gdp", label: "GDP", value: "Rp 22,139 T", sub: "2024 · current prices", detail: "About US$ 1.37 trillion at 2024 rates." },
  { key: "growth", label: "Economic growth", value: "5.03%", sub: "2024 · year on year", detail: "Tenth straight year above 5% outside the pandemic." },
  { key: "gdpCapita", label: "GDP per capita", value: "Rp 78.6m", sub: "2024 · about US$ 4,960", detail: "Up from Rp 71.0m in 2022." },
  { key: "inflation", label: "Inflation", value: "1.57%", sub: "Dec 2024 · year on year", detail: "Inside Bank Indonesia's 2.5% ± 1% target band." },
  { key: "unemployment", label: "Unemployment", value: "4.91%", sub: "Aug 2024 · open unemployment", detail: "Lowest since the pandemic; 7.47m people." },
  { key: "poverty", label: "Poverty rate", value: "9.03%", sub: "Mar 2024", detail: "25.22 million people below the poverty line." },
  { key: "hdi", label: "Human Development Index", value: "75.02", sub: "2024 · BPS", detail: "Life expectancy 74.1 years; mean schooling 9.1 years." },
];

// GDP growth, % year on year (BPS)
export const GDP_GROWTH = [
  { year: 2015, v: 4.88 }, { year: 2016, v: 5.03 }, { year: 2017, v: 5.07 },
  { year: 2018, v: 5.17 }, { year: 2019, v: 5.02 }, { year: 2020, v: -2.07 },
  { year: 2021, v: 3.7 }, { year: 2022, v: 5.31 }, { year: 2023, v: 5.05 },
  { year: 2024, v: 5.03 },
];

// GDP, Rp trillion, current prices (BPS)
export const GDP_LEVEL = [
  { year: 2015, v: 11526 }, { year: 2016, v: 12402 }, { year: 2017, v: 13589 },
  { year: 2018, v: 14837 }, { year: 2019, v: 15834 }, { year: 2020, v: 15434 },
  { year: 2021, v: 16977 }, { year: 2022, v: 19589 }, { year: 2023, v: 20892 },
  { year: 2024, v: 22139 },
];

// Inflation, December year on year, % (BPS)
export const INFLATION = [
  { year: 2019, v: 2.72 }, { year: 2020, v: 1.68 }, { year: 2021, v: 1.87 },
  { year: 2022, v: 5.51 }, { year: 2023, v: 2.61 }, { year: 2024, v: 1.57 },
];

// Open unemployment rate, August, % (BPS)
export const UNEMPLOYMENT = [
  { year: 2019, v: 5.28 }, { year: 2020, v: 7.07 }, { year: 2021, v: 6.49 },
  { year: 2022, v: 5.86 }, { year: 2023, v: 5.32 }, { year: 2024, v: 4.91 },
];

// Poverty rate, March, % (BPS)
export const POVERTY = [
  { year: 2019, v: 9.41 }, { year: 2020, v: 9.78 }, { year: 2021, v: 10.14 },
  { year: 2022, v: 9.54 }, { year: 2023, v: 9.36 }, { year: 2024, v: 9.03 },
];

// Population, millions (BPS: census 2010/2020, mid-year estimates otherwise)
export const POPULATION = [
  { year: 2010, v: 237.6 }, { year: 2015, v: 255.6 }, { year: 2020, v: 270.2 },
  { year: 2021, v: 272.7 }, { year: 2022, v: 275.8 }, { year: 2023, v: 278.7 },
  { year: 2024, v: 281.6 },
];

// Age structure 2024, % of population (BPS estimate)
export const AGE = [
  { group: "0–14", v: 24.8, note: "69.8m children" },
  { group: "15–24", v: 16.9, note: "47.6m young people" },
  { group: "25–54", v: 41.5, note: "116.9m working age" },
  { group: "55–64", v: 9.7, note: "27.3m" },
  { group: "65+", v: 7.1, note: "20.0m seniors" },
];

// GDP by sector, % share of GDP 2024 (BPS)
export const SECTORS = [
  { name: "Manufacturing", v: 18.9 },
  { name: "Wholesale & retail trade", v: 12.9 },
  { name: "Agriculture, forestry & fishing", v: 12.5 },
  { name: "Construction", v: 9.7 },
  { name: "Mining & quarrying", v: 8.4 },
  { name: "Transport & storage", v: 5.0 },
  { name: "Finance & insurance", v: 4.3 },
  { name: "Information & communication", v: 4.0 },
  { name: "Public administration", v: 3.5 },
  { name: "Education", v: 3.3 },
  { name: "Accommodation & food", v: 2.6 },
  { name: "Real estate", v: 2.4 },
  { name: "Health & social work", v: 1.2 },
  { name: "Other services", v: 11.3 },
];

// Trade, US$ billion (BPS)
export const TRADE = [
  { year: 2019, exports: 167.7, imports: 171.3 },
  { year: 2020, exports: 163.2, imports: 141.6 },
  { year: 2021, exports: 231.6, imports: 196.2 },
  { year: 2022, exports: 291.9, imports: 237.5 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];

// Provinces, 2024 mid-year population estimates in millions (BPS, rounded).
// density = people per km2 (rounded), capital, island group.
export const PROVINCES = [
  { name: "West Java", pop: 49.9, density: 1413, capital: "Bandung", region: "Java" },
  { name: "East Java", pop: 41.8, density: 874, capital: "Surabaya", region: "Java" },
  { name: "Central Java", pop: 38.0, density: 1162, capital: "Semarang", region: "Java" },
  { name: "North Sumatra", pop: 15.6, density: 214, capital: "Medan", region: "Sumatra" },
  { name: "Banten", pop: 12.4, density: 1285, capital: "Serang", region: "Java" },
  { name: "Jakarta", pop: 10.7, density: 16135, capital: "Jakarta", region: "Java" },
  { name: "South Sulawesi", pop: 9.4, density: 201, capital: "Makassar", region: "Sulawesi" },
  { name: "Lampung", pop: 9.3, density: 269, capital: "Bandar Lampung", region: "Sumatra" },
  { name: "South Sumatra", pop: 8.9, density: 97, capital: "Palembang", region: "Sumatra" },
  { name: "Riau", pop: 6.8, density: 78, capital: "Pekanbaru", region: "Sumatra" },
  { name: "West Sumatra", pop: 5.9, density: 140, capital: "Padang", region: "Sumatra" },
  { name: "West Kalimantan", pop: 5.8, density: 39, capital: "Pontianak", region: "Kalimantan" },
  { name: "Aceh", pop: 5.6, density: 96, capital: "Banda Aceh", region: "Sumatra" },
  { name: "West Nusa Tenggara", pop: 5.6, density: 301, capital: "Mataram", region: "Nusa Tenggara" },
  { name: "East Nusa Tenggara", pop: 5.6, density: 116, capital: "Kupang", region: "Nusa Tenggara" },
  { name: "Bali", pop: 4.4, density: 761, capital: "Denpasar", region: "Nusa Tenggara" },
  { name: "South Kalimantan", pop: 4.2, density: 109, capital: "Banjarmasin", region: "Kalimantan" },
  { name: "East Kalimantan", pop: 3.9, density: 30, capital: "Samarinda", region: "Kalimantan" },
  { name: "Yogyakarta", pop: 3.7, density: 1192, capital: "Yogyakarta", region: "Java" },
  { name: "Jambi", pop: 3.6, density: 72, capital: "Jambi", region: "Sumatra" },
  { name: "Central Sulawesi", pop: 3.1, density: 50, capital: "Palu", region: "Sulawesi" },
  { name: "Central Kalimantan", pop: 2.8, density: 18, capital: "Palangka Raya", region: "Kalimantan" },
  { name: "Southeast Sulawesi", pop: 2.8, density: 73, capital: "Kendari", region: "Sulawesi" },
  { name: "North Sulawesi", pop: 2.7, density: 195, capital: "Manado", region: "Sulawesi" },
  { name: "Riau Islands", pop: 2.2, density: 268, capital: "Tanjung Pinang", region: "Sumatra" },
  { name: "Maluku", pop: 2.0, density: 43, capital: "Ambon", region: "Maluku & Papua" },
  { name: "Bangka Belitung", pop: 1.5, density: 91, capital: "Pangkal Pinang", region: "Sumatra" },
  { name: "Highland Papua", pop: 1.5, density: 27, capital: "Wamena", region: "Maluku & Papua" },
  { name: "Central Papua", pop: 1.4, density: 23, capital: "Nabire", region: "Maluku & Papua" },
  { name: "North Maluku", pop: 1.4, density: 43, capital: "Sofifi", region: "Maluku & Papua" },
  { name: "Gorontalo", pop: 1.2, density: 106, capital: "Gorontalo", region: "Sulawesi" },
  { name: "West Papua", pop: 1.2, density: 19, capital: "Manokwari", region: "Maluku & Papua" },
  { name: "Papua", pop: 1.1, density: 14, capital: "Jayapura", region: "Maluku & Papua" },
  { name: "North Kalimantan", pop: 0.7, density: 10, capital: "Tanjung Selor", region: "Kalimantan" },
  { name: "South Papua", pop: 0.6, density: 5, capital: "Merauke", region: "Maluku & Papua" },
  { name: "Southwest Papua", pop: 0.6, density: 15, capital: "Sorong", region: "Maluku & Papua" },
  { name: "West Sulawesi", pop: 1.6, density: 95, capital: "Mamuju", region: "Sulawesi" },
];

export const FACTS = [
  { label: "Provinces", value: "38", sub: "since the 2022 split of Papua" },
  { label: "Islands", value: "17,508", sub: "named islands, BPS" },
  { label: "Regencies & cities", value: "514", sub: "416 regencies, 98 cities" },
  { label: "Land area", value: "1.91m km²", sub: "largest archipelago state" },
  { label: "Forest cover", value: "49.9%", sub: "of land area, 2023" },
  { label: "Internet users", value: "221m", sub: "79.5% of population, 2024" },
];
