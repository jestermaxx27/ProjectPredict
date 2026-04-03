"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface PredictionChartProps {
  data: {
    successProbability: number
    delayRisk: number
    costOverrunRisk: number
  }
  benchmarks: {
    industrySuccessRate: number
    similarSuccessRate: number
  }
}

export function PredictionChart({ data, benchmarks }: PredictionChartProps) {
  const chartData = [
    {
      metric: "Success",
      yourProject: data.successProbability,
      industry: benchmarks.industrySuccessRate,
      similar: benchmarks.similarSuccessRate,
    },
    {
      metric: "Delay Risk",
      yourProject: data.delayRisk,
      industry: 40,
      similar: 35,
    },
    {
      metric: "Cost Risk",
      yourProject: data.costOverrunRisk,
      industry: 35,
      similar: 30,
    },
  ]

  const chartConfig = {
    yourProject: {
      label: "Your Project",
      color: "hsl(var(--chart-1))",
    },
    industry: {
      label: "Industry Avg",
      color: "hsl(var(--chart-2))",
    },
    similar: {
      label: "Similar Projects",
      color: "hsl(var(--chart-3))",
    },
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Comparative Analysis</CardTitle>
        <CardDescription>Your project vs industry benchmarks</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="metric" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Bar dataKey="yourProject" fill="var(--color-yourProject)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="industry" fill="var(--color-industry)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="similar" fill="var(--color-similar)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
