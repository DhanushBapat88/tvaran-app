"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Edit, BarChart, FileText, ChevronDown, ChevronUp } from "lucide-react"
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts"

import { getAthleteById, type Athlete } from "@/lib/coach-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Skeleton } from "@/components/ui/skeleton"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Progress } from "@/components/ui/progress"
import type { Assessment } from "@/lib/types"

export default function AthleteProfilePage() {
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const [athlete, setAthlete] = useState<Athlete | null>(null)
  const [coachNotes, setCoachNotes] = useState("")
  const [expandedAssessments, setExpandedAssessments] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const id = Array.isArray(params.id) ? params.id[0] : params.id
    const foundAthlete = getAthleteById(id)
    if (foundAthlete) {
      setAthlete(foundAthlete)
      // Mock loading notes
      setCoachNotes(`Initial observations for ${foundAthlete.name}:\n- Shows great potential in ${foundAthlete.sport}.\n- Needs to focus on improving consistency.`)
    } else {
      router.push("/coach/dashboard")
    }
  }, [params.id, router])

  const chartData = athlete?.assessments
    .map((a) => ({
      date: new Date(a.date).toLocaleDateString("en-US", { month: 'short', day: 'numeric' }),
      overallScore: a.overallScore,
    }))
    .reverse()

  const handleSaveNotes = () => {
    // In a real app, you'd save this to your backend
    console.log("Saving notes:", coachNotes)
    toast({
      title: "Notes Saved",
      description: `Your private notes for ${athlete?.name} have been updated.`,
    })
  }

  const toggleAssessment = (assessmentId: string) => {
    setExpandedAssessments(prev => ({
      ...prev,
      [assessmentId]: !prev[assessmentId]
    }))
  }

  if (!athlete) {
    return <AthleteProfileSkeleton />
  }

  return (
    <div className="space-y-6">
      <Button variant="outline" onClick={() => router.back()}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Roster
      </Button>

      <Card>
        <CardHeader className="flex flex-col md:flex-row md:items-start md:gap-6">
          <Avatar className="h-24 w-24 border">
            <AvatarImage src={athlete.avatarUrl} />
            <AvatarFallback>{athlete.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 mt-4 md:mt-0">
            <CardTitle className="text-3xl">{athlete.name}</CardTitle>
            <CardDescription className="text-base">
              {athlete.age} years old | {athlete.sport}
            </CardDescription>
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart className="h-5 w-5" />
            Performance History
          </CardTitle>
          <CardDescription>Overall score trend over time.</CardDescription>
        </CardHeader>
        <CardContent>
           <ChartContainer config={{}} className="h-[250px] w-full">
            <ResponsiveContainer>
              <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[0, 100]} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltipContent />} />
                <Legend />
                <Line type="monotone" dataKey="overallScore" stroke="hsl(var(--primary))" strokeWidth={2} name="Overall Score" />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Assessment History
            </CardTitle>
            <CardDescription>Review all submitted performance analyses.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {athlete.assessments.map(assessment => (
              <AssessmentItem 
                key={assessment.id}
                assessment={assessment}
                isExpanded={!!expandedAssessments[assessment.id]}
                onToggle={() => toggleAssessment(assessment.id)}
              />
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Edit className="h-5 w-5" />
              Coach's Private Notes
            </CardTitle>
            <CardDescription>Your personal feedback and observations, visible only to you.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={coachNotes}
              onChange={(e) => setCoachNotes(e.target.value)}
              rows={10}
              placeholder="Add your expert feedback here..."
            />
            <Button onClick={handleSaveNotes}>Save Notes</Button>
          </CardContent>
        </Card>
      </div>

    </div>
  )
}

function AssessmentItem({ assessment, isExpanded, onToggle }: { assessment: Assessment, isExpanded: boolean, onToggle: () => void}) {
  return (
    <div className="border rounded-lg">
      <button onClick={onToggle} className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/50">
        <div>
          <p className="font-semibold">{new Date(assessment.date).toLocaleDateString('en-US', { dateStyle: 'long' })}</p>
          <p className="text-sm text-muted-foreground">Overall Score: <span className="font-bold text-primary">{assessment.overallScore}/100</span></p>
        </div>
        {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
      </button>
      {isExpanded && (
        <div className="p-4 border-t bg-card space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <MetricProgress label="Speed" value={assessment.speed} />
              <MetricProgress label="Agility" value={assessment.agility} />
              <MetricProgress label="Strength" value={assessment.strength} />
              <MetricProgress label="Technique" value={assessment.technique} />
            </div>
            <div>
                <h4 className="font-semibold mb-1">Strengths</h4>
                <p className="text-sm text-muted-foreground">{assessment.strengths}</p>
            </div>
             <div>
                <h4 className="font-semibold mb-1">Areas for Improvement</h4>
                <p className="text-sm text-muted-foreground">{assessment.areasForImprovement}</p>
            </div>
        </div>
      )}
    </div>
  )
}

function MetricProgress({ label, value }: { label: string; value: number }) {
  return (
    <div className="w-full">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-sm font-bold text-primary">{value}/100</span>
      </div>
      <Progress value={value} aria-label={`${label} score`} />
    </div>
  )
}


function AthleteProfileSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-10 w-40" />
      <Card>
        <CardHeader className="flex flex-col md:flex-row md:items-start md:gap-6">
          <Skeleton className="h-24 w-24 rounded-full" />
          <div className="flex-1 mt-4 md:mt-0 space-y-2">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-5 w-48" />
          </div>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-52 mb-2" />
          <Skeleton className="h-5 w-72" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-[250px] w-full" />
        </CardContent>
      </Card>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-48 mb-2" />
            <Skeleton className="h-5 w-64" />
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-56 mb-2" />
            <Skeleton className="h-5 w-80" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-10 w-28" />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
