"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import {
  ChartContainer,
  ChartTooltipContent,
  ChartConfig
} from "@/components/ui/chart"
import { comparisonData, comparisonConfig } from "@/lib/data"

export function ComparisonChart() {
  return (
    <ChartContainer config={comparisonConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={comparisonData} layout="vertical" margin={{ left: 10 }}>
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
        <Bar dataKey="solar" stackId="a" fill="var(--color-solar)" radius={[0, 4, 4, 0]} />
        <Bar dataKey="wind" stackId="a" fill="var(--color-wind)" />
        <Bar dataKey="hydro" stackId="a" fill="var(--color-hydro)" radius={[4, 0, 0, 4]} />
      </BarChart>
    </ChartContainer>
  )
}
