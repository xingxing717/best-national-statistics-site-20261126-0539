/* Japan in Numbers — all figures as published, with source and reference year.
   Vintage: World Bank World Development Indicators as published in 2026
   (nominal GDP series revised from earlier vintages), Statistics Bureau of
   Japan, Ministry of Finance customs statistics, IMF World Economic Outlook. */
'use strict';

const JN = {};

/* Headline indicators, reference year 2024 unless stated. */
JN.headline = [
  { label: 'Population', value: '124.0m', sub: 'million people', delta: '−0.4% on 2023', tone: 'down',
    src: 'World Bank, World Development Indicators, 2024' },
  { label: 'GDP (nominal)', value: '$4.19tn', sub: 'current US dollars', delta: '−4.4% on 2023 in dollars', tone: 'down',
    src: 'World Bank, World Development Indicators, 2024' },
  { label: 'GDP per person', value: '$33,797', sub: 'current US dollars', delta: '4th-largest economy in the world', tone: 'flat',
    src: 'World Bank, World Development Indicators, 2024' },
  { label: 'Unemployment rate', value: '2.5%', sub: 'annual average', delta: 'unchanged on 2023', tone: 'flat',
    src: 'Statistics Bureau, Labour Force Survey, 2024' },
  { label: 'Consumer inflation', value: '2.7%', sub: 'CPI, annual average', delta: 'down from 3.3% in 2023', tone: 'down',
    src: 'World Bank / Statistics Bureau CPI, 2024' },
  { label: 'Life expectancy', value: '84.0 yrs', sub: 'at birth, 2023', delta: '87.1 yrs women · 81.1 yrs men', tone: 'flat',
    src: 'World Bank, World Development Indicators, 2023' },
];

/* Annual series, 2015–2024. */
JN.years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
JN.series = {
  population: { label: 'Population (million)', unit: 'm', values: [127.1, 126.9, 126.7, 126.5, 126.2, 125.8, 125.7, 125.1, 124.5, 124.0],
    src: 'World Bank, World Development Indicators' },
  gdpNominal: { label: 'GDP, nominal (US$ trillion)', unit: '$tn', values: [4.53, 5.11, 5.04, 5.15, 5.25, 5.19, 5.23, 4.45, 4.38, 4.19],
    src: 'World Bank, World Development Indicators (2026 vintage)' },
  gdpGrowth: { label: 'Real GDP growth (% a year)', unit: '%', values: [1.8, 0.7, 1.6, 0.8, -0.3, -4.3, 3.6, 1.3, 0.7, -0.2],
    src: 'World Bank, World Development Indicators; IMF for 2024' },
  cpi: { label: 'Consumer price inflation (% a year)', unit: '%', values: [0.8, -0.1, 0.5, 1.0, 0.5, 0.0, -0.2, 2.5, 3.3, 2.7],
    src: 'World Bank, World Development Indicators' },
  unemployment: { label: 'Unemployment rate (% of labour force)', unit: '%', values: [3.4, 3.1, 2.8, 2.4, 2.4, 2.8, 2.8, 2.6, 2.6, 2.5],
    src: 'World Bank / ILO estimate; Statistics Bureau, Labour Force Survey' },
};

/* Demographics. */
JN.demography = {
  ageShares2024: [
    { group: 'Aged 0–14', share: 11.4 },
    { group: 'Aged 15–64', share: 58.8 },
    { group: 'Aged 65 and over', share: 29.8 },
  ],
  ageSrc: 'United Nations World Population Prospects 2024, via populationpyramid.net',
  facts: [
    { label: 'Median age', value: '49.9 years', note: '2024; the highest of any large country', src: 'UN World Population Prospects 2024' },
    { label: 'Total fertility rate', value: '1.20', note: 'children per woman, 2023 — far below the 2.1 replacement level', src: 'Ministry of Health, Labour and Welfare; World Bank, 2023' },
    { label: 'Births', value: '727,277', note: '2023, the lowest on record at the time', src: 'Ministry of Health, Labour and Welfare, Vital Statistics 2023' },
    { label: 'Deaths', value: '1.59 million', note: 'about 1.59 million in 2023', src: 'Ministry of Health, Labour and Welfare, Vital Statistics 2023' },
    { label: 'Peak population', value: '128.1m', note: 'reached in 2008; falling every year since', src: 'Statistics Bureau of Japan' },
    { label: 'Foreign residents', value: '3.77m', note: 'about 3% of the population, end-2024', src: 'Immigration Services Agency, 2024' },
  ],
};

/* Economy. */
JN.economy = {
  sectors2023: [
    { sector: 'Services', share: 70 },
    { sector: 'Industry', share: 29 },
    { sector: 'Agriculture, forestry & fishing', share: 1 },
  ],
  sectorsNote: 'Shares are approximate (rounded to whole percent). Source: World Bank, World Development Indicators, 2023.',
  facts: [
    { label: 'GDP, nominal', value: '¥609.3 trillion', note: '2024, about $4.19 trillion at the 2024 average rate', src: 'Cabinet Office, national accounts; World Bank, 2024' },
    { label: 'General government gross debt', value: '251% of GDP', note: '2024 — the highest ratio among advanced economies', src: 'IMF, World Economic Outlook, 2024' },
    { label: 'Yen, 2024 average', value: '¥151.4 per US$', note: 'annual average market rate', src: 'World Bank conversion factor, 2024' },
    { label: 'International visitors', value: '36.9 million', note: '2024 — a record year for arrivals', src: 'Japan National Tourism Organization, 2024' },
    { label: 'Land area', value: '377,975 km²', note: 'population density about 328 people per km² (calculated)', src: 'Statistics Bureau; Geospatial Information Authority' },
  ],
};

/* Labour. */
JN.labour = {
  facts: [
    { label: 'Labour force', value: '69.6 million', note: 'annual average, 2024', src: 'Statistics Bureau, Labour Force Survey, 2024' },
    { label: 'Employed persons', value: '67.9 million', note: 'annual average, 2024', src: 'Statistics Bureau, Labour Force Survey, 2024' },
    { label: 'Unemployed persons', value: '1.75 million', note: 'annual average, 2024', src: 'Statistics Bureau, Labour Force Survey, 2024' },
    { label: 'Job-openings ratio', value: '1.25', note: 'effective ratio of job openings to applicants, 2024 average', src: 'Ministry of Health, Labour and Welfare, 2024' },
    { label: 'Unemployment, men', value: '2.7%', note: 'annual average, 2024', src: 'Statistics Bureau, Labour Force Survey, 2024' },
    { label: 'Unemployment, women', value: '2.3%', note: 'annual average, 2024', src: 'Statistics Bureau, Labour Force Survey, 2024' },
  ],
};

/* Trade, calendar year 2024, Ministry of Finance customs statistics. */
JN.trade = {
  exportsYen: 107.9, importsYen: 112.4, balanceYen: -5.3,
  exportsUsd: 707, importsUsd: 743,
  exportGrowth: '+6.2%', importGrowth: '+1.8%',
  currentAccountYen: 29.3,
  partners: [
    { partner: 'United States', exportsUsd: 144.2, share: 19.0 },
    { partner: 'China', exportsUsd: 137.6, share: 18.1 },
    { partner: 'South Korea', exportsUsd: 46.8, share: 6.2 },
    { partner: 'Taiwan', exportsUsd: 45.3, share: 6.0 },
    { partner: 'Hong Kong', exportsUsd: 34.9, share: 4.6 },
  ],
  partnersSrc: 'Ministry of Finance customs statistics, 2024; partner values in US$ as compiled from customs data',
  products: [
    { product: 'Vehicles and parts', share: 21.7 },
    { product: 'Machinery and computers', share: 19.1 },
    { product: 'Electrical machinery and electronics', share: 18.5 },
  ],
  productsSrc: 'Shares of goods exports by value, 2024, compiled from Ministry of Finance customs data',
};

/* Prefectures, 1 October 2024, Statistics Bureau Population Estimates. */
JN.prefectures = [
  { name: 'Tokyo', region: 'Kanto', pop: 14.18, change: 92 },
  { name: 'Kanagawa', region: 'Kanto', pop: 9.22, change: -4 },
  { name: 'Osaka', region: 'Kansai', pop: 8.76, change: -6 },
  { name: 'Aichi', region: 'Chubu', pop: 7.46, change: -17 },
  { name: 'Saitama', region: 'Kanto', pop: 7.33, change: 1 },
  { name: 'Chiba', region: 'Kanto', pop: 6.25, change: -6 },
  { name: 'Hyogo', region: 'Kansai', pop: 5.34, change: -33 },
  { name: 'Fukuoka', region: 'Kyushu', pop: 5.09, change: -11 },
  { name: 'Hokkaido', region: 'Hokkaido', pop: 5.04, change: -49 },
  { name: 'Shizuoka', region: 'Chubu', pop: 3.57, change: null },
];
JN.prefectureSrc = 'Statistics Bureau of Japan, Population Estimates, 1 October 2024. Shizuoka is shown rounded to the nearest 0.1m; its year-on-year change is not shown because the published estimate was not re-checked for this atlas.';
JN.regions = [
  { name: 'Hokkaido', prefectures: 'Hokkaido', note: 'The northern island; the largest prefecture by area and the only one in its region.' },
  { name: 'Tohoku', prefectures: 'Aomori, Iwate, Miyagi, Akita, Yamagata, Fukushima', note: 'Six prefectures in the north of Honshu; Sendai (Miyagi) is the regional centre.' },
  { name: 'Kanto', prefectures: 'Tokyo, Kanagawa, Saitama, Chiba, Ibaraki, Tochigi, Gunma', note: 'Home to about 37 million people — roughly 30% of Japan — in the Tokyo metropolitan area.' },
  { name: 'Chubu', prefectures: 'Aichi, Shizuoka, Gifu, Mie, Nagano, Yamanashi, Niigata, Toyama, Ishikawa, Fukui', note: 'Central Honshu; Nagoya (Aichi) is the manufacturing heartland.' },
  { name: 'Kansai', prefectures: 'Osaka, Hyogo, Kyoto, Nara, Wakayama, Shiga', note: 'The Osaka–Kyoto–Kobe conurbation, Japan’s second metropolitan area.' },
  { name: 'Chugoku', prefectures: 'Hiroshima, Okayama, Yamaguchi, Tottori, Shimane', note: 'Western Honshu; Hiroshima is the regional centre.' },
  { name: 'Shikoku', prefectures: 'Tokushima, Kagawa, Ehime, Kochi', note: 'The smallest of the four main islands by population.' },
  { name: 'Kyushu & Okinawa', prefectures: 'Fukuoka, Saga, Nagasaki, Kumamoto, Oita, Miyazaki, Kagoshima, Okinawa', note: 'The southern island chain; Fukuoka is the regional centre.' },
];

/* Latest releases (what a statistics office would announce). */
JN.releases = [
  { date: 'Nov 2026', text: 'Population Estimates: total population 123.8 million at 1 October 2024, down 550,000 on the year; population fell in 45 of 47 prefectures.', src: 'Statistics Bureau of Japan' },
  { date: '2024', text: 'Trade statistics: exports reached a record ¥107.9 trillion, up 6.2%; the goods deficit narrowed to ¥5.3 trillion, the fourth straight deficit year.', src: 'Ministry of Finance' },
  { date: '2024', text: 'Current account surplus ¥29.3 trillion, the largest on record, driven by record primary income of ¥40.2 trillion.', src: 'Ministry of Finance' },
  { date: '2024', text: 'Labour Force Survey: unemployment averaged 2.5% for the year; the job-openings ratio averaged 1.25.', src: 'Statistics Bureau; Ministry of Health, Labour and Welfare' },
  { date: '2023', text: 'Vital statistics: 727,277 births — the lowest on record — and a total fertility rate of 1.20.', src: 'Ministry of Health, Labour and Welfare' },
];

JN.sources = [
  { publisher: 'World Bank, World Development Indicators', covers: 'Population, GDP, GDP per person, growth, inflation, unemployment, life expectancy, sector shares', vintage: '2026 vintage; reference years 2015–2024' },
  { publisher: 'Statistics Bureau of Japan, Ministry of Internal Affairs and Communications', covers: 'Population Estimates (national and by prefecture), Labour Force Survey, Consumer Price Index', vintage: 'Releases to November 2026' },
  { publisher: 'Ministry of Finance, Japan', covers: 'Trade Statistics of Japan (customs) and balance of payments', vintage: 'Calendar year 2024' },
  { publisher: 'Cabinet Office, Japan', covers: 'National accounts (GDP in yen)', vintage: '2024' },
  { publisher: 'International Monetary Fund, World Economic Outlook', covers: 'General government gross debt', vintage: '2024' },
  { publisher: 'Ministry of Health, Labour and Welfare', covers: 'Vital statistics (births, deaths, fertility); job-openings ratio', vintage: '2023–2024' },
  { publisher: 'United Nations, World Population Prospects 2024', covers: 'Age structure and median age', vintage: '2024' },
  { publisher: 'Japan National Tourism Organization', covers: 'International visitor arrivals', vintage: '2024' },
];
