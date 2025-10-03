"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import {
  ChartContainer,
  ChartTooltipContent,
  ChartConfig
} from "@/components/ui/chart"
import { timeSeriesData, chartConfig } from "@/lib/data"

export function TimeSeriesChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <LineChart
        accessibilityLayer
        data={timeSeriesData}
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
          tickFormatter={(value) => value.slice(2)}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => `${value / 1000}k`}
        />
        <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
        <Line dataKey="Germany" type="monotone" stroke="var(--color-Germany)" strokeWidth={2} dot={false} />
        <Line dataKey="USA" type="monotone" stroke="var(--color-USA)" strokeWidth={2} dot={false} />
        <Line dataKey="China" type="monotone" stroke="var(--color-China)" strokeWidth={2} dot={false} />
      </LineChart>
    </ChartContainer>
  )
}
