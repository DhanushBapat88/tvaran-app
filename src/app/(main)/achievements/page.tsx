"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Star, TrendingUp, Zap, Shield, Target } from "lucide-react"

const achievements = [
  {
    title: "First Assessment",
    description: "Completed your first performance analysis.",
    icon: Star,
    unlocked: true,
  },
  {
    title: "Personal Best",
    description: "Achieved a new personal best overall score.",
    icon: Trophy,
    unlocked: true,
  },
  {
    title: "5-Week Streak",
    description: "Completed an assessment every week for 5 weeks.",
    icon: TrendingUp,
    unlocked: true,
  },
  {
    title: "Speed Demon",
    description: "Scored over 90 in the Speed metric.",
    icon: Zap,
    unlocked: false,
  },
  {
    title: "Agility Master",
    description: "Scored over 90 in the Agility metric.",
    icon: Target,
    unlocked: false,
  },
  {
    title: "Strength Titan",
    description: "Scored over 90 in the Strength metric.",
    icon: Shield,
    unlocked: false,
  },
   {
    title: "Perfect Form",
    description: "Scored over 90 in the Technique metric.",
    icon: Award,
    unlocked: false,
  },
  {
    title: "Century Mark",
    description: "Achieved a perfect score of 100 in any metric.",
    icon: Star,
    unlocked: false,
  },
];

import { Trophy } from "lucide-react";

export default function AchievementsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Achievements</h1>
        <p className="text-muted-foreground">Celebrate your milestones and progress.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {achievements.map((achievement, index) => (
          <Card key={index} className={`transition-all ${achievement.unlocked ? 'border-accent' : 'border-dashed'}`}>
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div 
                className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${achievement.unlocked ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}
              >
                <achievement.icon className={`h-10 w-10 ${achievement.unlocked ? '' : 'text-muted-foreground'}`} />
              </div>
              <h3 className={`font-semibold text-lg ${achievement.unlocked ? 'text-foreground' : 'text-muted-foreground'}`}>{achievement.title}</h3>
              <p className="text-muted-foreground text-sm mt-1">{achievement.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
