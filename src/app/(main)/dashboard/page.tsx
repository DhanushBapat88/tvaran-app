"use client"

import Link from "next/link"
import { ArrowUpRight, PlusCircle, MessageSquare } from "lucide-react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

import { useAssessments } from "@/lib/hooks/use-assessments"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"

const chartConfig = {
  overallScore: {
    label: "Overall Score",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export default function Dashboard() {
  const { assessments, isInitialized } = useAssessments()
  const latestAssessment = assessments?.[0]

  const chartData = assessments
    .map((a) => ({
      date: new Date(a.date).toLocaleDateString("en-US", { month: 'short', day: 'numeric' }),
      overallScore: a.overallScore,
    }))
    .reverse()

  if (!isInitialized) {
    return <DashboardSkeleton />
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Welcome, Athlete!
          </h1>
          <p className="text-muted-foreground">Here's a look at your performance journey.</p>
        </div>
        <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href="/new-assessment">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Assessment
          </Link>
        </Button>
      </div>

      {assessments.length === 0 ? (
        <Card className="text-center py-12">
          <CardHeader>
            <CardTitle>No Assessments Yet</CardTitle>
            <CardDescription>Upload your first performance video to get started!</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/new-assessment">Upload Video</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Progress Over Time</CardTitle>
              <CardDescription>Your overall score from recent assessments.</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[250px] w-full">
                <ResponsiveContainer>
                  <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 0, left: -20 }}>
                    <XAxis
                      dataKey="date"
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                      fontSize={12}
                    />
                    <YAxis
                      domain={[0, 100]}
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                      fontSize={12}
                    />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                    <Bar dataKey="overallScore" fill="var(--color-overallScore)" radius={8} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Latest Assessment
              </CardTitle>
              <CardDescription>{new Date(latestAssessment.date).toLocaleDateString()}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-5xl font-bold">{latestAssessment.overallScore}<span className="text-2xl text-muted-foreground">/100</span></div>
              <p className="text-xs text-muted-foreground mt-2">
                Overall Performance Score
              </p>
              <div className="mt-4 space-y-3">
                <MetricProgress label="Speed" value={latestAssessment.speed} />
                <MetricProgress label="Agility" value={latestAssessment.agility} />
                <MetricProgress label="Strength" value={latestAssessment.strength} />
                <MetricProgress label="Technique" value={latestAssessment.technique} />
              </div>
            </CardContent>
          </Card>
        </div>
      )}
       <Button asChild className="fixed bottom-20 right-4 md:bottom-6 md:right-6 h-16 w-16 rounded-full shadow-lg bg-primary hover:bg-primary/90 z-40">
        <Link href="/chat">
          <MessageSquare className="h-8 w-8 text-primary-foreground" />
          <span className="sr-only">Chat with AI Coach</span>
        </Link>
      </Button>
    </div>
  )
}

function MetricProgress({ label, value }: { label: string; value: number }) {
  return (
    <div className="w-full">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-sm font-medium text-muted-foreground">{value}/100</span>
      </div>
      <Progress value={value} aria-label={`${label} score`} />
    </div>
  )
}

function DashboardSkeleton() {
  return (
     <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <Skeleton className="h-9 w-64 mb-2" />
          <Skeleton className="h-5 w-80" />
        </div>
        <Skeleton className="h-10 w-40" />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <Skeleton className="h-6 w-48 mb-2" />
            <Skeleton className="h-4 w-72" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-[250px] w-full" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-32 mb-2" />
            <Skeleton className="h-4 w-24" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-16 w-32 mb-2" />
            <Skeleton className="h-4 w-48 mb-6" />
            <div className="space-y-4">
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-full" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
