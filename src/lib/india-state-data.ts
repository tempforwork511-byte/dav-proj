import type { ChartConfig } from "@/components/ui/chart";

export const indiaStateData = [
  { state: "Rajasthan", solar: 10500, wind: 4300, hydro: 1000, other: 500, total: 16300, nuclear: 1180, thermal: 9500 },
  { state: "Gujarat", solar: 6300, wind: 8000, hydro: 700, other: 600, total: 15600, nuclear: 1400, thermal: 25000 },
  { state: "Karnataka", solar: 7500, wind: 5000, hydro: 3500, other: 1000, total: 17000, nuclear: 1400, thermal: 9800 },
  { state: "Tamil Nadu", solar: 4500, wind: 9500, hydro: 2200, other: 800, total: 17000, nuclear: 2440, thermal: 15000 },
  { state: "Maharashtra", solar: 3000, wind: 4700, hydro: 3000, other: 1200, total: 11900, nuclear: 1400, thermal: 24000 },
  { state: "Andhra P.", solar: 4200, wind: 4100, hydro: 1600, other: 500, total: 10400, nuclear: 0, thermal: 9000 },
  { state: "Madhya P.", solar: 2500, wind: 2500, hydro: 2000, other: 300, total: 7300, nuclear: 0, thermal: 7500 },
  { state: "Telangana", solar: 3900, wind: 100, hydro: 1500, other: 200, total: 5700, nuclear: 0, thermal: 6000 },
  { state: "Uttar Pradesh", solar: 2000, wind: 100, hydro: 500, other: 400, total: 3000, nuclear: 1400, thermal: 18000 },
  { state: "Punjab", solar: 1000, wind: 0, hydro: 1200, other: 200, total: 2400, nuclear: 0, thermal: 5000 },
];

export const indiaStateConfig = {
  solar: { label: 'Solar', color: 'hsl(var(--chart-1))' },
  wind: { label: 'Wind', color: 'hsl(var(--chart-2))' },
  hydro: { label: 'Hydro', color: 'hsl(var(--chart-3))' },
  other: { label: "Other", color: "hsl(var(--chart-4))" },
  nuclear: { label: "Nuclear", color: "#f59e0b" },
  thermal: { label: "Thermal", color: "hsl(var(--chart-5))" },
  total: { label: 'Total' }
} satisfies ChartConfig;
