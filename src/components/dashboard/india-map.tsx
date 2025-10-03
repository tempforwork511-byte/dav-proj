"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import {
  ChartContainer,
  ChartTooltipContent,
  ChartConfig
} from "@/components/ui/chart"
import { indiaStateData, indiaStateConfig } from "@/lib/india-state-data";

export function IndiaStateChart() {
    return (
        <ChartContainer config={indiaStateConfig} className="min-h-[400px] w-full">
            <BarChart
                accessibilityLayer
                data={indiaStateData}
                layout="vertical"
                margin={{ left: 20, right: 20 }}
            >
                <CartesianGrid horizontal={false} />
                <YAxis
                    dataKey="state"
                    type="category"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    width={80}
                />
                <XAxis type="number" dataKey="total" hide />
                <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                <Bar dataKey="solar" stackId="a" fill="var(--color-solar)" radius={[0, 4, 4, 0]} />
                <Bar dataKey="wind" stackId="a" fill="var(--color-wind)" />
                <Bar dataKey="hydro" stackId="a" fill="var(--color-hydro)" />
                <Bar dataKey="other" stackId="a" fill="var(--color-other)" radius={[4, 0, 0, 4]} />
            </BarChart>
        </ChartContainer>
    );
}
