export const timeSeriesData = [
  { year: '2010', Germany: 2200, USA: 1800, China: 2500, India: 1000, World: 10000 },
  { year: '2011', Germany: 2300, USA: 1900, China: 2800, India: 1100, World: 11000 },
  { year: '2012', Germany: 2400, USA: 2000, China: 3100, India: 1200, World: 12000 },
  { year: '2013', Germany: 2450, USA: 2050, China: 3150, India: 1250, World: 12500 },
  { year: '2014', Germany: 2480, USA: 2080, China: 3180, India: 1280, World: 12800 },
  { year: '2015', Germany: 2500, USA: 2100, China: 3200, India: 1300, World: 13000 },
  { year: '2016', Germany: 2600, USA: 2400, China: 3800, India: 1500, World: 14000 },
  { year: '2017', Germany: 2800, USA: 2600, China: 4500, India: 1800, World: 15500 },
  { year: '2018', Germany: 3100, USA: 2900, China: 5200, India: 2200, World: 17000 },
  { year: '2019', Germany: 3500, USA: 3300, China: 6000, India: 2700, World: 19000 },
  { year: '2020', Germany: 4000, USA: 3800, China: 7100, India: 3300, World: 21000 },
  { year: '2021', Germany: 4500, USA: 4400, China: 8200, India: 4000, World: 24000 },
  { year: '2022', Germany: 5100, USA: 5000, China: 9300, India: 4800, World: 27000 },
  { year: '2023', Germany: 5800, USA: 5700, China: 10500, India: 5700, World: 30000 },
  { year: '2024', Germany: 6500, USA: 6400, China: 11800, India: 6800, World: 34000 },
];

export const chartConfig = {
  Germany: { label: 'Germany', color: 'hsl(var(--chart-1))' },
  USA: { label: 'USA', color: 'hsl(var(--chart-2))' },
  China: { label: 'China', color: 'hsl(var(--chart-3))' },
  India: { label: 'India', color: 'hsl(var(--chart-4))' },
  World: { label: 'World', color: 'hsl(var(--chart-5))' },
};

export const comparisonData = [
    { country: 'USA', solar: 110, wind: 140, hydro: 70, other: 30 },
    { country: 'China', solar: 250, wind: 280, hydro: 350, other: 90 },
    { country: 'Germany', solar: 60, wind: 65, hydro: 10, other: 20 },
    { country: 'India', solar: 70, wind: 45, hydro: 52, other: 18 },
    { country: 'Brazil', solar: 25, wind: 22, hydro: 110, other: 15 },
    { country: 'Canada', solar: 7, wind: 15, hydro: 82, other: 8 },
    { country: 'Japan', solar: 80, wind: 5, hydro: 22, other: 10 },
    { country: 'Australia', solar: 30, wind: 10, hydro: 7, other: 5 },
];

export const comparisonConfig = {
  solar: { label: 'Solar', color: 'hsl(var(--chart-4))' },
  wind: { label: 'Wind', color: 'hsl(var(--chart-2))' },
  hydro: { label: 'Hydro', color: 'hsl(var(--chart-5))' },
  other: { label: 'Other', color: 'hsl(var(--chart-1))' },
};

export const forecastData = [
  { year: '2025', actual: 6800, forecast: 7500, target: 8000 },
  { year: '2026', actual: null, forecast: 8200, target: 8800 },
  { year: '2027', actual: null, forecast: 9000, target: 9600 },
  { year: '2028', actual: null, forecast: 9800, target: 10400 },
  { year: '2029', actual: null, forecast: 10700, target: 11200 },
  { year: '2030', actual: null, forecast: 11500, target: 12000 },
];

export const forecastConfig = {
  actual: { label: 'Actual', color: 'hsl(var(--chart-1))' },
  forecast: { label: 'Forecast', color: 'hsl(var(--chart-2))' },
  target: { label: 'Target', color: 'hsl(var(--chart-3))' },
};

export const countries = ['India', 'USA', 'China', 'Germany', 'Brazil', 'Canada', 'Japan', 'Australia'];
