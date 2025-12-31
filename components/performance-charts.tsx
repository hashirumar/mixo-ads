"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import type { PerformanceMetrics } from "@/types/api"

interface PerformanceChartsProps {
  data: PerformanceMetrics[]
  statusData: { status: string; count: number; total_spend: number }[]
  isLoading?: boolean
}

const statusColors = {
  active: "hsl(142.5, 70%, 58%)", // Bright emerald green
  paused: "hsl(200.1, 70%, 60%)", // Bright cyan blue
  completed: "hsl(85.8, 75%, 65%)", // Bright lime yellow
}

export function PerformanceCharts({ data, statusData, isLoading }: PerformanceChartsProps) {
  const chartConfig = {
    clicks: {
      label: "Clicks",
      color: "hsl(142.5, 70%, 58%)", // Emerald green
    },
    conversions: {
      label: "Conversions",
      color: "hsl(85.8, 75%, 65%)", // Lime yellow
    },
    spend: {
      label: "Spend",
      color: "hsl(200.1, 70%, 60%)", // Cyan blue
    },
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Line Chart - Performance Trends */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Trends</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex h-[300px] items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
            </div>
          ) : (
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="date"
                    tickFormatter={(value) => {
                      const date = new Date(value)
                      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
                    }}
                    className="text-xs"
                  />
                  <YAxis className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Line
                    type="monotone"
                    dataKey="clicks"
                    stroke="hsl(142.5, 70%, 58%)"
                    strokeWidth={2}
                    dot={{ fill: "hsl(142.5, 70%, 58%)", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="conversions"
                    stroke="hsl(85.8, 75%, 65%)"
                    strokeWidth={2}
                    dot={{ fill: "hsl(85.8, 75%, 65%)", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          )}
        </CardContent>
      </Card>

      {/* Pie Chart - Campaign Status Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Campaign Status Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex h-[300px] items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
            </div>
          ) : (
            <ChartContainer
              config={{
                active: { label: "Active", color: "hsl(142.5, 70%, 58%)" },
                paused: { label: "Paused", color: "hsl(200.1, 70%, 60%)" },
                completed: { label: "Completed", color: "hsl(85.8, 75%, 65%)" },
              }}
              className="h-[300px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="count"
                    nameKey="status"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    stroke="hsl(var(--card))"
                    strokeWidth={2}
                    label={({ status, count }) => `${status}: ${count}`}
                  >
                    {statusData.map((entry) => (
                      <Cell key={entry.status} fill={statusColors[entry.status as keyof typeof statusColors]} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
