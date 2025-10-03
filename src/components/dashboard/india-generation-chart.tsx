"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from "recharts"
import {
  ChartContainer,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { indiaGenerationData, indiaGenerationConfig } from "@/lib/india-data"

export function IndiaGenerationChart() {
  return (
    <ChartContainer config={indiaGenerationConfig} className="min-h-[200px] w-full">
      <LineChart
        accessibilityLayer
        data={indiaGenerationData}
        margin={{
          top: 24,
          right: 10,
          left: 10,
          bottom: 5,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="year"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <Tooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
        <Legend content={<ChartLegendContent />} />
        <Line dataKey="solar" type="monotone" stroke="var(--color-solar)" strokeWidth={2} dot={false} />
        <Line dataKey="wind" type="monotone" stroke="var(--color-wind)" strokeWidth={2} dot={false} />
        <Line dataKey="hydro" type="monotone" stroke="var(--color-hydro)" strokeWidth={2} dot={false} />
        <Line dataKey="coal" type="monotone" stroke="var(--color-coal)" strokeWidth={2} dot={false} />
      </LineChart>
    </ChartContainer>
  )
}
