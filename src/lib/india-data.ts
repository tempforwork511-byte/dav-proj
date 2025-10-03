import type { ChartConfig } from "@/components/ui/chart";

export const indiaEnergyMixData = [
  { source: "Solar", value: 102, fill: "var(--color-solar)" },
  { source: "Wind", value: 82, fill: "var(--color-wind)" },
  { source: "Hydro", value: 146, fill: "var(--color-hydro)" },
  { source: "Other Renewables", value: 45, fill: "var(--color-other)" },
  { source: "Coal & Lignite", value: 1420, fill: "var(--color-coal)" },
  { source: "Gas", value: 130, fill: "var(--color-gas)" },
  { source: "Nuclear", value: 48, fill: "var(--color-nuclear)" },
];

export const indiaEnergyMixConfig = {
  solar: { label: "Solar", color: "hsl(var(--chart-1))" },
  wind: { label: "Wind", color: "hsl(var(--chart-2))" },
  hydro: { label: "Hydro", color: "hsl(var(--chart-3))" },
  other: { label: "Other Renewables", color: "hsl(var(--chart-4))" },
  coal: { label: "Coal & Lignite", color: "hsl(var(--chart-5))" },
  gas: { label: "Gas", color: "#6b7280" },
  nuclear: { label: "Nuclear", color: "#f59e0b" },
} satisfies ChartConfig;

export const indiaGenerationData = [
  { year: "2015", solar: 5.1, wind: 26.5, hydro: 121.4, coal: 945.3, gas: 120.7, nuclear: 37.4 },
  { year: "2016", solar: 7.9, wind: 33.2, hydro: 122.3, coal: 1021.1, gas: 125.1, nuclear: 37.7 },
  { year: "2017", solar: 13.5, wind: 40.3, hydro: 126.1, coal: 1089.4, gas: 128.9, nuclear: 38.2 },
  { year: "2018", solar: 25.8, wind: 52.6, hydro: 134.7, coal: 1157.2, gas: 130.5, nuclear: 38.3 },
  { year: "2019", solar: 39.3, wind: 60.3, hydro: 156.3, coal: 1174.0, gas: 129.8, nuclear: 45.2 },
  { year: "2020", solar: 50.1, wind: 60.1, hydro: 150.5, coal: 1114.8, gas: 120.2, nuclear: 46.5 },
  { year: "2021", solar: 61.2, wind: 66.4, hydro: 151.3, coal: 1253.1, gas: 115.3, nuclear: 47.1 },
  { year: "2022", solar: 79.4, wind: 71.1, hydro: 162.0, coal: 1354.5, gas: 105.1, nuclear: 47.5 },
  { year: "2023", solar: 102.0, wind: 82.1, hydro: 146.0, coal: 1420.0, gas: 100.0, nuclear: 48.0 },
  { year: "2024", solar: 125.0, wind: 90.0, hydro: 150.0, coal: 1490.0, gas: 95.0, nuclear: 50.0 },
];

export const indiaGenerationConfig = {
  solar: { label: "Solar", color: "hsl(var(--chart-1))" },
  wind: { label: "Wind", color: "hsl(var(--chart-2))" },
  hydro: { label: "Hydro", color: "hsl(var(--chart-3))" },
  coal: { label: "Coal", color: "hsl(var(--chart-5))" },
  gas: { label: "Gas", color: "#6b7280" },
  nuclear: { label: "Nuclear", color: "#f59e0b" },
} satisfies ChartConfig;
