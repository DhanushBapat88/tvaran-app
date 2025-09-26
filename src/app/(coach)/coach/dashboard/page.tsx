
"use client"

import { useState, useMemo, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Search, UserPlus, Edit, BarChart, FileText, PlayCircle, MessageSquarePlus, MessageSquare, Sparkles, Target, ChevronDown, ChevronUp } from "lucide-react"
import { LineChart, Line, Bar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts"

import { mockAthletes, type Athlete } from "@/lib/coach-data"
import type { Annotation } from "@/lib/types"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Progress } from "@/components/ui/progress"
import type { Assessment } from "@/lib/types"

const useMockRoster = () => {
    const [athletes, setAthletes] = useState<Athlete[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate fetching data
        const timer = setTimeout(() => {
            setAthletes(mockAthletes);
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    return { athletes, isLoading };
}


export default function CoachDashboard() {
  const router = useRouter();
  const { athletes: roster, isLoading } = useMockRoster();
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedAthleteIds, setSelectedAthleteIds] = useState<string[]>([])
  const [activeAthleteId, setActiveAthleteId] = useState<string | null>(null)
  const [coachNotes, setCoachNotes] = useState<Record<string, string>>({})

  const { toast } = useToast()

  useEffect(() => {
    // Pre-fill notes for demo
    const initialNotes: Record<string, string> = {}
    roster.forEach(a => {
        initialNotes[a.id] = `Initial observations for ${a.name}:\n- Shows great potential in ${a.sport}.\n- Needs to focus on improving consistency.`
    })
    setCoachNotes(initialNotes)
    if (roster.length > 0 && !activeAthleteId) {
        setActiveAthleteId(roster[0].id)
        setSelectedAthleteIds([roster[0].id])
    }
  }, [roster, activeAthleteId])


  const filteredAthletes = useMemo(() => 
    roster.filter((athlete) =>
      athlete.name.toLowerCase().includes(searchTerm.toLowerCase())
    ), [searchTerm, roster]
  )

  const handleSelectAthlete = (athleteId: string) => {
    setSelectedAthleteIds((prev) => {
      const newSelection = prev.includes(athleteId)
        ? prev.filter((id) => id !== athleteId)
        : [...prev, athleteId]
      
      if (newSelection.length === 1) {
        setActiveAthleteId(newSelection[0])
      } else {
        setActiveAthleteId(null)
      }
      
      return newSelection
    })
  }

  const handleRosterItemClick = (athleteId: string) => {
    setActiveAthleteId(athleteId)
    setSelectedAthleteIds([athleteId])
  }

  const handleSaveNotes = () => {
    if (!activeAthlete) return;
    console.log("Saving notes for", activeAthlete.name, ":", coachNotes[activeAthlete.id])
    toast({
      title: "Notes Saved",
      description: `Your private notes for ${activeAthlete.name} have been updated.`,
    })
  }

  const activeAthlete = useMemo(() => 
    roster.find(a => a.id === activeAthleteId), 
  [activeAthleteId, roster])

  const selectedAthletesData = useMemo(() =>
    roster.filter(a => selectedAthleteIds.includes(a.id)),
    [selectedAthleteIds, roster]
  )

  const isMultiSelect = selectedAthleteIds.length > 1;

  if (isLoading) {
    return <div className="flex items-center justify-center h-full"><p>Loading Roster...</p></div>
  }
  
  if (roster.length === 0) {
      return (
          <div className="flex items-center justify-center h-full">
              <div className="text-center">
                  <h2 className="text-2xl font-semibold">Welcome, Coach!</h2>
                  <p className="text-muted-foreground mt-2">Your roster is empty. Start by connecting with your athletes.</p>
                  <Button className="mt-4" onClick={() => router.push('/coach/find-athletes')}>
                      <Search className="mr-2" />
                      Find & Connect with Athletes
                  </Button>
              </div>
          </div>
      )
  }

  return (
    <div className="flex h-[calc(100vh-theme(height.16))] w-full bg-muted/30">
      {/* Left Panel: Roster */}
      <div className="w-1/4 min-w-[300px] border-r flex flex-col bg-card">
        <div className="p-4 border-b">
          <h2 className="text-xl font-bold">Team Roster</h2>
          <div className="relative mt-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search athletes..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <ScrollArea className="flex-1">
            {filteredAthletes.map(athlete => (
                <div 
                    key={athlete.id}
                    className={`flex items-center gap-4 p-3 border-b cursor-pointer hover:bg-muted/50 ${activeAthleteId === athlete.id && !isMultiSelect ? 'bg-muted' : ''}`}
                >
                    <Checkbox
                        id={`select-${athlete.id}`}
                        checked={selectedAthleteIds.includes(athlete.id)}
                        onCheckedChange={() => handleSelectAthlete(athlete.id)}
                    />
                    <div className="flex-1 flex items-center gap-3" onClick={() => handleRosterItemClick(athlete.id)}>
                        <Avatar>
                            <AvatarImage src={athlete.avatarUrl} />
                            <AvatarFallback>{athlete.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <p className="font-semibold">{athlete.name}</p>
                            <p className="text-sm text-muted-foreground">{athlete.sport}</p>
                        </div>
                        <div className="text-right">
                           <p className="text-lg font-bold text-primary">{athlete.latestOverallScore}</p>
                           <p className="text-xs text-muted-foreground">Score</p>
                        </div>
                    </div>
                </div>
            ))}
        </ScrollArea>
        <div className="p-4 border-t">
            <Button className="w-full" onClick={() => router.push('/coach/find-athletes')}>
                <UserPlus className="mr-2"/> Add Athlete
            </Button>
        </div>
      </div>

      {/* Center Panel: Analysis View */}
      <main className="flex-1 p-4 md:p-6 overflow-y-auto">
        {!activeAthlete && !isMultiSelect && (
            <div className="flex items-center justify-center h-full">
                <div className="text-center">
                    <h2 className="text-2xl font-semibold">Welcome, Coach</h2>
                    <p className="text-muted-foreground mt-2">Select an athlete from the roster to view their details or select multiple to compare.</p>
                </div>
            </div>
        )}
        {(activeAthlete || isMultiSelect) && (
            <Tabs defaultValue="progress" className="w-full">
                <TabsList>
                    <TabsTrigger value="progress">Progress Analysis</TabsTrigger>
                    <TabsTrigger value="review" disabled={isMultiSelect}>Performance Review</TabsTrigger>
                    <TabsTrigger value="messages">Messages</TabsTrigger>
                </TabsList>
                <TabsContent value="progress" className="mt-4">
                  {isMultiSelect ? (
                    <AthleteComparisonView athletes={selectedAthletesData} />
                  ) : activeAthlete ? (
                    <SingleAthleteProgressView athlete={activeAthlete} />
                  ) : null}
                </TabsContent>
                <TabsContent value="review" className="mt-4">
                  {activeAthlete && !isMultiSelect && <PerformanceReviewView athlete={activeAthlete} />}
                </TabsContent>
                <TabsContent value="messages" className="mt-4">
                  {isMultiSelect ? <MultiMessageView /> : activeAthlete ? <DirectMessageView recipient={activeAthlete} /> : null}
                </TabsContent>
            </Tabs>
        )}
      </main>

      {/* Right Panel: Coach's Notes */}
      <aside className="w-1/4 min-w-[300px] border-l flex flex-col bg-card">
         {activeAthlete && !isMultiSelect ? (
            <>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                    <Edit className="h-5 w-5" />
                    Coach's Private Notes
                    </CardTitle>
                    <CardDescription>For {activeAthlete.name}, visible only to you.</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col gap-4">
                    <Textarea
                        value={coachNotes[activeAthlete.id] || ''}
                        onChange={(e) => setCoachNotes(prev => ({...prev, [activeAthlete.id]: e.target.value}))}
                        rows={15}
                        className="flex-1"
                        placeholder="Add your expert feedback here..."
                    />
                </CardContent>
                <CardFooter>
                    <Button onClick={handleSaveNotes} className="w-full">Save Notes</Button>
                </CardFooter>
            </>
         ) : (
             <div className="flex items-center justify-center h-full">
                <div className="text-center p-4">
                    <h3 className="font-semibold">Private Notes</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                        {isMultiSelect ? 'Multi-select is active. Select a single athlete to view or edit notes.' : 'Select an athlete to see your notes.'}
                    </p>
                </div>
            </div>
         )}
      </aside>
    </div>
  )
}

function SingleAthleteProgressView({ athlete }: { athlete: Athlete }) {
    const chartData = athlete.assessments
    .map((a) => ({
      date: new Date(a.date).toLocaleDateString("en-US", { month: 'short', day: 'numeric' }),
      overallScore: a.overallScore,
      speed: a.speed,
      agility: a.agility,
      strength: a.strength,
      technique: a.technique,
    }))
    .reverse()

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BarChart className="h-5 w-5" />
                    Performance History: {athlete.name}
                </CardTitle>
                <CardDescription>Overall score trend and metric-specific progress over time.</CardDescription>
            </CardHeader>
            <CardContent>
               <ChartContainer config={{}} className="h-[300px] w-full">
                <ResponsiveContainer>
                  <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[0, 100]} tickLine={false} axisLine={false} />
                    <Tooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Line type="monotone" dataKey="overallScore" stroke="hsl(var(--primary))" strokeWidth={2} name="Overall Score" />
                    <Line type="monotone" dataKey="speed" stroke="hsl(var(--chart-2))" name="Speed" />
                    <Line type="monotone" dataKey="agility" stroke="hsl(var(--chart-3))" name="Agility" />
                    <Line type="monotone" dataKey="strength" stroke="hsl(var(--chart-4))" name="Strength" />
                    <Line type="monotone" dataKey="technique" stroke="hsl(var(--chart-5))" name="Technique" />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
        </Card>
    )
}

function AthleteComparisonView({ athletes }: { athletes: Athlete[] }) {
    const comparisonData = useMemo(() => {
        const metrics = ["speed", "agility", "strength", "technique", "latestOverallScore"];
        const metricLabels: { [key: string]: string } = {
            latestOverallScore: "Overall",
            speed: "Speed",
            agility: "Agility",
            strength: "Strength",
            technique: "Technique",
        };

        return metrics.map(metric => {
            const dataPoint: any = { name: metricLabels[metric] };
            athletes.forEach(athlete => {
                const latestAssessment = athlete.assessments[0];
                let value = 0;
                if (metric === 'latestOverallScore') {
                    value = athlete.latestOverallScore;
                } else if (latestAssessment) {
                    value = latestAssessment[metric as keyof typeof latestAssessment] as number || 0;
                }
                dataPoint[athlete.name] = value;
            });
            return dataPoint;
        });
    }, [athletes]);

    const colors = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))"];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Athlete Comparison</CardTitle>
                <CardDescription>Side-by-side comparison of latest performance metrics.</CardDescription>
            </CardHeader>
            <CardContent>
                 <ChartContainer config={{}} className="h-[400px] w-full">
                    <ResponsiveContainer>
                        <RechartsBarChart data={comparisonData} layout="vertical" margin={{ left: 10, right: 20 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis type="number" domain={[0, 100]} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                           <YAxis type="category" dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} width={80} />
                           <Tooltip content={<ChartTooltipContent />} />
                           <Legend />
                           {athletes.map((athlete, index) => (
                               <Bar key={athlete.id} dataKey={athlete.name} fill={colors[index % colors.length]} radius={[0, 4, 4, 0]} />
                           ))}
                        </RechartsBarChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}

function PerformanceReviewView({ athlete }: { athlete: Athlete }) {
  const [selectedAssessment, setSelectedAssessment] = useState<Assessment | null>(athlete.assessments[0] || null);
  
  if (!selectedAssessment) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No Assessments</CardTitle>
          <CardDescription>{athlete.name} has not submitted any assessments yet.</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Assessment History</CardTitle>
            <CardDescription>Select an assessment to review.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[calc(100vh-20rem)]">
              <div className="space-y-2 pr-4">
                {athlete.assessments.map(assessment => (
                  <button
                    key={assessment.id}
                    onClick={() => setSelectedAssessment(assessment)}
                    className={`w-full p-3 text-left rounded-lg border ${selectedAssessment?.id === assessment.id ? 'bg-muted border-primary' : 'hover:bg-muted/50'}`}
                  >
                    <p className="font-semibold">{new Date(assessment.date).toLocaleDateString('en-US', { dateStyle: 'long' })}</p>
                    <p className="text-sm text-muted-foreground">Overall Score: <span className="font-bold text-primary">{assessment.overallScore}/100</span></p>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-2">
        <VideoReview assessment={selectedAssessment} athlete={athlete} />
      </div>
    </div>
  )
}


function VideoReview({ assessment, athlete }: { assessment: Assessment, athlete: Athlete }) {
    const { toast } = useToast();
    const [annotations, setAnnotations] = useState<Annotation[]>([]);
    const [newAnnotation, setNewAnnotation] = useState("");

    useEffect(() => {
        // Mock loading annotations for the selected assessment
        setAnnotations([
            { id: 'anno1', timestamp: 15, comment: "Excellent footwork leading into the shot." },
            { id: 'anno2', timestamp: 5, comment: "Good initial stance, but watch the backlift." }
        ].sort((a, b) => a.timestamp - b.timestamp));
    }, [assessment]);

    const handleAddAnnotation = () => {
        if (!newAnnotation.trim()) return;
        const currentTime = Math.floor(Math.random() * 30); // Mock timestamp
        const annotation: Annotation = {
            id: `anno-${Date.now()}`,
            timestamp: currentTime,
            comment: newAnnotation
        };
        setAnnotations([...annotations, annotation].sort((a,b) => a.timestamp - b.timestamp));
        setNewAnnotation("");
        toast({
            title: "Annotation Added",
            description: `Your note at ${currentTime}s has been saved.`
        });
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Performance Video</CardTitle>
                    <CardDescription>{athlete.name} - {new Date(assessment.date).toLocaleDateString('en-US', { dateStyle: 'long' })}</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="aspect-video bg-black rounded-lg flex items-center justify-center relative group mb-4">
                        <PlayCircle className="h-16 w-16 text-white/50 group-hover:text-white transition-colors" />
                    </div>
                     <div className="space-y-2">
                        <Textarea 
                            value={newAnnotation}
                            onChange={(e) => setNewAnnotation(e.target.value)}
                            placeholder="Add a time-stamped comment to the video..."
                        />
                        <Button onClick={handleAddAnnotation}>
                            <MessageSquarePlus className="mr-2 h-4 w-4" />
                            Add Note to Video
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>AI Analysis & Annotations</CardTitle>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[300px] pr-4">
                         <div className="space-y-6">
                            <div className="space-y-4">
                                <MetricProgress label="Speed" value={assessment.speed} />
                                <MetricProgress label="Agility" value={assessment.agility} />
                                <MetricProgress label="Strength" value={assessment.strength} />
                                <MetricProgress label="Technique" value={assessment.technique} />
                            </div>
                            <div>
                                <h3 className="font-semibold mb-2 flex items-center gap-2"><Sparkles className="text-green-500"/> Strengths</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{assessment.strengths}</p>
                            </div>
                            <div>
                                <h3 className="font-semibold mb-2 flex items-center gap-2"><Target className="text-amber-500" /> Areas for Improvement</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{assessment.areasForImprovement}</p>
                            </div>
                            <div>
                                <h3 className="font-semibold mb-2">Coach's Annotations</h3>
                                <div className="space-y-3">
                                    {annotations.length > 0 ? annotations.map(anno => (
                                        <div key={anno.id} className="flex gap-3 text-sm p-3 bg-muted rounded-md">
                                            <div className="font-mono text-primary font-semibold">@{anno.timestamp}s</div>
                                            <p className="text-muted-foreground flex-1">{anno.comment}</p>
                                        </div>
                                    )) : <p className="text-sm text-muted-foreground text-center py-4">No annotations added yet.</p>}
                                </div>
                            </div>
                        </div>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
    );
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

function MultiMessageView() {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <MessageSquare className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="font-semibold text-lg">Direct Messaging</h3>
            <p className="text-sm text-muted-foreground mt-1">Select a single athlete from the roster to start a conversation.</p>
        </div>
    )
}

function DirectMessageView({ recipient }: { recipient: Athlete }) {
  const [messages, setMessages] = useState([
    { id: 1, text: `Hey ${recipient.name}, great work on the last session. Let's talk about your footwork.`, sender: 'coach' },
    { id: 2, text: `Thanks, Coach! I was wondering about that. What did you notice?`, sender: 'athlete' },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSend = () => {
    if (newMessage.trim() === '') return;
    setMessages([...messages, { id: Date.now(), text: newMessage, sender: 'coach' }]);
    setNewMessage('');
  };

  return (
    <Card className="flex flex-col h-[calc(100vh-12rem)]">
      <CardHeader className="flex flex-row items-center gap-3 border-b">
        <Avatar>
          <AvatarImage src={recipient.avatarUrl} />
          <AvatarFallback>{recipient.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <CardTitle>{recipient.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'coach' ? 'justify-end' : 'justify-start'}`}>
            {msg.sender === 'athlete' && (
              <Avatar className="h-8 w-8">
                <AvatarImage src={recipient.avatarUrl} />
                <AvatarFallback>{recipient.name.charAt(0)}</AvatarFallback>
              </Avatar>
            )}
            <div className={`max-w-md p-3 rounded-lg ${msg.sender === 'coach' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
              <p className="text-sm">{msg.text}</p>
            </div>
          </div>
        ))}
      </CardContent>
      <CardFooter className="border-t p-4">
        <div className="relative w-full">
          <Input 
            placeholder="Type your message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <Button size="sm" className="absolute right-1 top-1/2 -translate-y-1/2" onClick={handleSend}>Send</Button>
        </div>
      </CardFooter>
    </Card>
  );
}
