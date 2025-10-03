"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Cell } from "recharts"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { comparisonConfig } from "@/lib/data"

export function ComparisonChart({ data, selectedCountry }: { data: any[], selectedCountry?: string }) {
  return (
    <ChartContainer config={comparisonConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={data} layout="vertical" margin={{ left: 10 }}>
        <CartesianGrid horizontal={false} />
        <YAxis
          dataKey="country"
          type="category"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          width={60}
        />
        <XAxis type="number" hide />
        <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
        <Bar dataKey="solar" stackId="a" fill="var(--color-solar)" radius={[0, 4, 4, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} opacity={selectedCountry && entry.country !== selectedCountry ? 0.5 : 1} />
          ))}
        </Bar>
        <Bar dataKey="wind" stackId="a" fill="var(--color-wind)">
           {data.map((entry, index) => (
            <Cell key={`cell-${index}`} opacity={selectedCountry && entry.country !== selectedCountry ? 0.5 : 1} />
          ))}
        </Bar>
        <Bar dataKey="hydro" stackId="a" fill="var(--color-hydro)" radius={[4, 0, 0, 4]}>
           {data.map((entry, index) => (
            <Cell key={`cell-${index}`} opacity={selectedCountry && entry.country !== selectedCountry ? 0.5 : 1} />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}
