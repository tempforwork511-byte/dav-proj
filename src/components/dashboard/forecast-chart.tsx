"use client"

import { Line, LineChart, CartesianGrid, XAxis, Tooltip, Legend } from "recharts"
import {
  ChartContainer,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { forecastData, forecastConfig } from "@/lib/data"

export function ForecastChart() {
  return (
    <ChartContainer config={forecastConfig} className="min-h-[200px] w-full">
      <LineChart
        accessibilityLayer
        data={forecastData}
        margin={{
          top: 5,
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
        <Tooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
        <Legend content={<ChartLegendContent />} />
        <Line dataKey="actual" type="monotone" stroke="var(--color-actual)" strokeWidth={2} dot={true} />
        <Line dataKey="forecast" type="monotone" stroke="var(--color-forecast)" strokeWidth={2} dot={false} />
        <Line dataKey="target" type="monotone" stroke="var(--color-target)" strokeWidth={2} strokeDasharray="3 3" dot={false} />
      </LineChart>
    </ChartContainer>
  )
}
