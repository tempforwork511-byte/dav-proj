"use client"

import { Pie, PieChart } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart"
import { indiaEnergyMixData, indiaEnergyMixConfig } from "@/lib/india-data"

export function IndiaEnergyMixChart() {
  return (
    <ChartContainer config={indiaEnergyMixConfig} className="min-h-[200px] w-full">
      <PieChart accessibilityLayer>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={indiaEnergyMixData}
          dataKey="value"
          nameKey="source"
          innerRadius={50}
          strokeWidth={5}
        />
      </PieChart>
    </ChartContainer>
  )
}
