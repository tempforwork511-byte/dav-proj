export const timeSeriesData = [
  { year: '2015', Germany: 2500, USA: 2100, China: 3200 },
  { year: '2016', Germany: 2600, USA: 2400, China: 3800 },
  { year: '2017', Germany: 2800, USA: 2600, China: 4500 },
  { year: '2018', Germany: 3100, USA: 2900, China: 5200 },
  { year: '2019', Germany: 3500, USA: 3300, China: 6000 },
  { year: '2020', Germany: 4000, USA: 3800, China: 7100 },
  { year: '2021', Germany: 4500, USA: 4400, China: 8200 },
  { year: '2022', Germany: 5100, USA: 5000, China: 9300 },
  { year: '2023', Germany: 5800, USA: 5700, China: 10500 },
  { year: '2024', Germany: 6500, USA: 6400, China: 11800 },
  { year: '2025', Germany: 7200, USA: 7100, China: 13000 },
];

export const chartConfig = {
  Germany: { label: 'Germany', color: 'hsl(var(--chart-1))' },
  USA: { label: 'USA', color: 'hsl(var(--chart-2))' },
  China: { label: 'China', color: 'hsl(var(--chart-3))' },
};

export const comparisonData = [
  { country: 'USA', solar: 110, wind: 140, hydro: 70 },
  { country: 'China', solar: 250, wind: 280, hydro: 350 },
  { country: 'Germany', solar: 60, wind: 65, hydro: 10 },
  { country: 'India', solar: 45, wind: 40, hydro: 50 },
  { country: 'Brazil', solar: 15, wind: 20, hydro: 110 },
  { country: 'Canada', solar: 5, wind: 15, hydro: 80 },
];

export const comparisonConfig = {
  solar: { label: 'Solar', color: 'hsl(var(--chart-4))' },
  wind: { label: 'Wind', color: 'hsl(var(--chart-2))' },
  hydro: { label: 'Hydro', color: 'hsl(var(--chart-5))' },
};

export const forecastData = [
  { year: '2025', actual: 7200, forecast: 7500, target: 8000 },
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

export const countries = ['USA', 'China', 'Germany', 'India', 'Brazil', 'Canada'];
