"use client"

import { useEffect, useState, useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import Confetti from "react-dom-confetti"
import { useAssessments } from "@/lib/hooks/use-assessments"
import type { Assessment } from "@/lib/types"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { ArrowLeft, BarChart, Bot, Sparkles, Target, Trophy } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AssessmentReportPage() {
  const router = useRouter()
  const params = useParams()
  const { getAssessmentById, isInitialized, assessments } = useAssessments()
  const [assessment, setAssessment] = useState<Assessment | null>(null)
  const [isNewPb, setIsNewPb] = useState(false)

  const confettiConfig = {
    angle: 90,
    spread: 360,
    startVelocity: 40,
    elementCount: 70,
    dragFriction: 0.12,
    duration: 3000,
    stagger: 3,
    width: "10px",
    height: "10px",
    colors: ["#a864fd", "#29cdff", "#78ff44", "#ff718d", "#fdff6a"]
  };

  useEffect(() => {
    if (isInitialized) {
      const id = Array.isArray(params.id) ? params.id[0] : params.id
      const foundAssessment = getAssessmentById(id)

      if (foundAssessment) {
        setAssessment(foundAssessment)

        const historicalScores = assessments
          .filter(a => a.id !== foundAssessment.id)
          .map(a => a.overallScore);
        
        const bestHistoricalScore = historicalScores.length > 0 ? Math.max(...historicalScores) : 0;

        if (foundAssessment.overallScore > bestHistoricalScore) {
          setIsNewPb(true);
        }

      } else {
        router.push("/history")
      }
    }
  }, [params.id, getAssessmentById, isInitialized, router, assessments])

  const percentileData = useMemo(() => {
    if (!assessment) return null;
    return {
      speed: Math.floor(Math.random() * 20) + 80, // Mock: Top 20%
      agility: Math.floor(Math.random() * 30) + 70, // Mock: Top 30%
      strength: Math.floor(Math.random() * 25) + 75, // Mock: Top 25%
      technique: Math.floor(Math.random() * 15) + 85, // Mock: Top 15%
    }
  }, [assessment])


  if (!isInitialized || !assessment) {
    return <ReportSkeleton />
  }

  return (
    <div className="space-y-6">
       <Button variant="outline" onClick={() => router.back()} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to History
      </Button>

      {isNewPb && (
        <Alert className="border-accent bg-accent/10 text-accent-foreground">
          <div className="flex items-center justify-center relative">
            <Trophy className="h-5 w-5 mr-2 text-accent" />
            <AlertTitle>New Personal Best!</AlertTitle>
            <Confetti active={isNewPb} config={confettiConfig} />
          </div>
          <AlertDescription>
            Congratulations! You've achieved a new highest overall score.
          </AlertDescription>
        </Alert>
      )}

      <Card className="overflow-hidden">
        <CardHeader className="bg-primary text-primary-foreground p-6">
          <CardTitle className="text-3xl">Assessment Report</CardTitle>
          <CardDescription className="text-primary-foreground/80">
            {new Date(assessment.date).toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' })} &bull; {assessment.sport}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-1 md:grid-cols-3">
            <div className="md:col-span-1 bg-card flex flex-col items-center justify-center p-8 text-center border-b md:border-b-0 md:border-r">
              <p className="text-muted-foreground">Overall Score</p>
              <div className="text-7xl font-bold text-primary my-2">{assessment.overallScore}</div>
              <p className="text-2xl text-muted-foreground">/ 100</p>
            </div>
            <div className="md:col-span-2 p-8 space-y-6">
              <h3 className="font-semibold flex items-center gap-2"><BarChart className="h-5 w-5 text-primary" /> Key Metrics Breakdown</h3>
              <MetricProgress label="Speed" value={assessment.speed} percentile={percentileData?.speed} />
              <MetricProgress label="Agility" value={assessment.agility} percentile={percentileData?.agility} />
              <MetricProgress label="Strength" value={assessment.strength} percentile={percentileData?.strength} />
              <MetricProgress label="Technique" value={assessment.technique} percentile={percentileData?.technique} />
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-green-500" />
              Strengths
            </CardTitle>
            <CardDescription>What you did well in this performance.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground leading-relaxed">
            {assessment.strengths}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-amber-500" />
              Areas for Improvement
            </CardTitle>
            <CardDescription>Actionable tips from our AI coach.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground leading-relaxed">
            {assessment.areasForImprovement}
          </CardContent>
        </Card>
      </div>

       {assessment.specificFocus && (
        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Bot className="h-5 w-5 text-primary" />
              AI notes on your focus area
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <p><strong>Your Focus:</strong> "{assessment.specificFocus}"</p>
            <p className="mt-2">The AI paid special attention to this aspect during the analysis, and the feedback provided incorporates insights related to your focus.</p>
          </CardContent>
        </Card>
      )}

    </div>
  )
}

function MetricProgress({ label, value, percentile }: { label: string; value: number, percentile?: number }) {
  return (
    <div className="w-full">
      <div className="flex justify-between mb-1 items-end">
        <span className="text-sm font-medium">{label}</span>
        <div className="text-right">
            <span className="text-sm font-bold text-primary">{value}/100</span>
            {percentile && <p className="text-xs text-muted-foreground">Top {100 - percentile}%</p>}
        </div>
      </div>
      <Progress value={value} aria-label={`${label} score`} />
    </div>
  )
}

function ReportSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-10 w-40 mb-4" />
      <Card>
        <CardHeader className="bg-muted">
          <Skeleton className="h-8 w-64 mb-2" />
          <Skeleton className="h-5 w-80" />
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-1 md:grid-cols-3">
             <div className="md:col-span-1 p-8 text-center border-b md:border-b-0 md:border-r">
                <Skeleton className="h-5 w-24 mx-auto mb-2" />
                <Skeleton className="h-20 w-32 mx-auto my-2" />
                <Skeleton className="h-6 w-20 mx-auto" />
             </div>
             <div className="md:col-span-2 p-8 space-y-6">
                <Skeleton className="h-6 w-56 mb-4" />
                <div className="space-y-4">
                  <Skeleton className="h-8 w-full" />
                  <Skeleton className="h-8 w-full" />
                  <Skeleton className="h-8 w-full" />
                  <Skeleton className="h-8 w-full" />
                </div>
             </div>
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
             <Skeleton className="h-6 w-32 mb-2" />
             <Skeleton className="h-5 w-56" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
             <Skeleton className="h-6 w-48 mb-2" />
             <Skeleton className="h-5 w-56" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/6" />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
