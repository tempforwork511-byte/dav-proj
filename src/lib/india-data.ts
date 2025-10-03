import type { ChartConfig } from "@/components/ui/chart";

export const indiaEnergyMixData = [
  { source: "Solar", value: 100, fill: "var(--color-solar)" },
  { source: "Wind", value: 45, fill: "var(--color-wind)" },
  { source: "Hydro", value: 50, fill: "var(--color-hydro)" },
  { source: "Other Renewables", value: 30, fill: "var(--color-other)" },
  { source: "Fossil Fuels", value: 250, fill: "var(--color-fossil)" },
];

export const indiaEnergyMixConfig = {
  solar: { label: "Solar", color: "hsl(var(--chart-1))" },
  wind: { label: "Wind", color: "hsl(var(--chart-2))" },
  hydro: { label: "Hydro", color: "hsl(var(--chart-3))" },
  other: { label: "Other Renewables", color: "hsl(var(--chart-4))" },
  fossil: { label: "Fossil Fuels", color: "hsl(var(--chart-5))" },
} satisfies ChartConfig;

export const indiaGenerationData = [
  { year: "2015", solar: 5, wind: 26, hydro: 121, coal: 945 },
  { year: "2016", solar: 8, wind: 33, hydro: 122, coal: 1021 },
  { year: "2017", solar: 13, wind: 40, hydro: 126, coal: 1089 },
  { year: "2018", solar: 26, wind: 53, hydro: 135, coal: 1157 },
  { year: "2019", solar: 39, wind: 60, hydro: 156, coal: 1174 },
  { year: "2020", solar: 50, wind: 60, hydro: 151, coal: 1115 },
  { year: "2021", solar: 61, wind: 66, hydro: 151, coal: 1253 },
  { year: "2022", solar: 79, wind: 71, hydro: 162, coal: 1354 },
  { year: "2023", solar: 102, wind: 82, hydro: 146, coal: 1420 },
  { year: "2024", solar: 125, wind: 90, hydro: 150, coal: 1490 },
];

export const indiaGenerationConfig = {
  solar: { label: "Solar", color: "hsl(var(--chart-1))" },
  wind: { label: "Wind", color: "hsl(var(--chart-2))" },
  hydro: { label: "Hydro", color: "hsl(var(--chart-3))" },
  coal: { label: "Coal", color: "hsl(var(--chart-5))" },
} satisfies ChartConfig;
