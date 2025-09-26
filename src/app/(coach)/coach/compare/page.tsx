"use client"

import { useEffect, useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { ArrowLeft, BarChart2 } from "lucide-react"

import { getAthleteById, type Athlete } from "@/lib/coach-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"

function ComparisonPageComponent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [athletes, setAthletes] = useState<Athlete[]>([])

  useEffect(() => {
    const ids = searchParams.get("ids")
    if (ids) {
      const athleteIds = ids.split(",")
      const foundAthletes = athleteIds
        .map((id) => getAthleteById(id))
        .filter((a): a is Athlete => !!a)
      setAthletes(foundAthletes)
    }
  }, [searchParams])

  const metrics = ["latestOverallScore", "speed", "agility", "strength", "technique"]
  const metricLabels: { [key: string]: string } = {
    latestOverallScore: "Overall Score",
    speed: "Speed",
    agility: "Agility",
    strength: "Strength",
    technique: "Technique",
  }

  if (athletes.length === 0) {
    return <ComparisonSkeleton />
  }
  
  const getMetricValue = (athlete: Athlete, metric: string) => {
    if (metric === 'latestOverallScore') return athlete.latestOverallScore;
    const latestAssessment = athlete.assessments[0];
    if (!latestAssessment) return 0;
    return latestAssessment[metric as keyof typeof latestAssessment] as number || 0
  }

  return (
    <div className="space-y-6">
      <Button variant="outline" onClick={() => router.back()}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Roster
      </Button>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart2 className="h-6 w-6" />
            Athlete Comparison
          </CardTitle>
          <CardDescription>
            Side-by-side comparison of selected athletes' key performance metrics.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[150px]">Metric</TableHead>
                  {athletes.map((athlete) => (
                    <TableHead key={athlete.id} className="text-center min-w-[150px]">
                      <div className="flex flex-col items-center gap-2">
                        <Avatar>
                          <AvatarImage src={athlete.avatarUrl} />
                          <AvatarFallback>{athlete.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="font-semibold">{athlete.name}</span>
                      </div>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {metrics.map((metric) => (
                  <TableRow key={metric}>
                    <TableCell className="font-medium">{metricLabels[metric]}</TableCell>
                    {athletes.map((athlete) => (
                      <TableCell key={athlete.id} className="text-center">
                        <div className="text-lg font-bold">
                           {getMetricValue(athlete, metric)}
                        </div>
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


export default function AthleteComparisonPage() {
    return (
        <Suspense fallback={<ComparisonSkeleton />}>
            <ComparisonPageComponent />
        </Suspense>
    )
}

function ComparisonSkeleton() {
    return (
        <div className="space-y-6">
            <Skeleton className="h-10 w-40" />
            <Card>
                <CardHeader>
                    <Skeleton className="h-7 w-56 mb-2" />
                    <Skeleton className="h-5 w-96" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-80 w-full" />
                </CardContent>
            </Card>
        </div>
    )
}
