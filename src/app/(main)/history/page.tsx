"use client"

import { useAssessments } from "@/lib/hooks/use-assessments"
import Link from "next/link"
import { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, BarChart3, TrendingUp, X } from "lucide-react"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

type MetricKey = "speed" | "agility" | "strength" | "technique" | "overallScore";

const chartConfig = {
  overallScore: {
    label: "Overall",
    color: "hsl(var(--primary))",
  },
  speed: {
    label: "Speed",
    color: "hsl(var(--chart-2))",
  },
  agility: {
    label: "Agility",
    color: "hsl(var(--chart-3))",
  },
  strength: {
    label: "Strength",
    color: "hsl(var(--chart-4))",
  },
  technique: {
    label: "Technique",
    color: "hsl(var(--chart-5))",
  },
} satisfies ChartConfig

export default function HistoryPage() {
  const { assessments, isInitialized } = useAssessments()
  const [selectedMetric, setSelectedMetric] = useState<MetricKey | null>(null)

  const chartData = assessments
    .map((a) => ({
      date: new Date(a.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      overallScore: a.overallScore,
      speed: a.speed,
      agility: a.agility,
      strength: a.strength,
      technique: a.technique,
    }))
    .reverse()

  const handleMetricClick = (metric: MetricKey) => {
    setSelectedMetric(metric);
  }

  if (!isInitialized) {
    return <HistorySkeleton />
  }

  if (assessments.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-center">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <BarChart3 className="mx-auto h-12 w-12 text-muted-foreground" />
            <CardTitle className="mt-4">No History Found</CardTitle>
            <CardDescription>
              You haven't completed any assessments yet. Start one to track your progress.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/new-assessment">Start First Assessment</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6" />
            Performance Trends
          </CardTitle>
          <CardDescription>
            Visualize your improvement across all key metrics over time. Click a metric in the legend to see its specific trend.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer>
              <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[0, 100]} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltipContent />} />
                <Legend onClick={(e) => handleMetricClick(e.dataKey as MetricKey)} wrapperStyle={{ cursor: 'pointer' }} />
                <Line type="monotone" dataKey="overallScore" strokeWidth={3} stroke="var(--color-overallScore)" />
                <Line type="monotone" dataKey="speed" stroke="var(--color-speed)" />
                <Line type="monotone" dataKey="agility" stroke="var(--color-agility)" />
                <Line type="monotone" dataKey="strength" stroke="var(--color-strength)" />
                <Line type="monotone" dataKey="technique" stroke="var(--color-technique)" />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Assessment History</CardTitle>
          <CardDescription>A log of all your past performance analyses.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Sport</TableHead>
                <TableHead className="text-right">Overall Score</TableHead>
                <TableHead className="w-[100px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assessments.map((assessment) => (
                <TableRow key={assessment.id}>
                  <TableCell className="font-medium">{new Date(assessment.date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{assessment.sport}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-bold">{assessment.overallScore}/100</TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/assessment/${assessment.id}`}>
                        View <ArrowUpRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Dialog open={!!selectedMetric} onOpenChange={() => setSelectedMetric(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Trend for: {selectedMetric && chartConfig[selectedMetric].label}</DialogTitle>
             <DialogDescription>
              Historical progress for this specific metric.
            </DialogDescription>
          </DialogHeader>
           {selectedMetric && (
              <div className="h-[300px] w-full pt-4">
                 <ChartContainer config={chartConfig} className="w-full h-full">
                    <ResponsiveContainer>
                      <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[0, 100]} tickLine={false} axisLine={false} />
                        <Tooltip content={<ChartTooltipContent />} />
                        <Legend />
                        <Line 
                          type="monotone" 
                          dataKey={selectedMetric} 
                          strokeWidth={3} 
                          stroke={`var(--color-${selectedMetric})`} 
                          name={chartConfig[selectedMetric].label}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                </ChartContainer>
              </div>
           )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function HistorySkeleton() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <Skeleton className="h-7 w-52 mb-2" />
          <Skeleton className="h-5 w-80" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-[300px] w-full" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <Skeleton className="h-7 w-48 mb-2" />
          <Skeleton className="h-5 w-72" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
