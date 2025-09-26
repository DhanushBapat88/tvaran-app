
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { useToast } from "@/hooks/use-toast"
import { PlusCircle, Trash2, Languages } from "lucide-react"

export default function ProfilePage() {
  const { toast } = useToast()
  const router = useRouter()
  const avatar = PlaceHolderImages.find(p => p.id === 'user-avatar')
  const [injuryLog, setInjuryLog] = useState("")

  const handleSaveChanges = () => {
    toast({
      title: "Changes Saved",
      description: "Your profile has been updated.",
    })
  }

  const handleAddInjury = () => {
     const newInjury = `${new Date().toLocaleDateString()}: New entry...`
     setInjuryLog(prev => prev ? `${prev}\n${newInjury}`: newInjury)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <Button variant="outline" onClick={() => router.push('/achievements')}>View Achievements</Button>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your account details here.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={avatar?.imageUrl} data-ai-hint={avatar?.imageHint} />
                  <AvatarFallback>A</AvatarFallback>
                </Avatar>
                <Button variant="outline">Change Photo</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue="Athlete" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="athlete@athyra.com" />
                </div>
              </div>
               <div className="space-y-2">
                 <Label>Language / भाषा</Label>
                 <Button variant="outline" size="sm" onClick={() => router.push('/language-select?redirect=/profile')}>
                    <Languages className="mr-2 h-4 w-4" />
                    Change Language
                </Button>
              </div>
              <Button onClick={handleSaveChanges}>Save Changes</Button>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle>Private Injury Log</CardTitle>
              <CardDescription>Keep a private record of injuries. Only visible to you.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <Textarea 
                placeholder="Log injuries, recovery progress, and notes..."
                value={injuryLog}
                onChange={e => setInjuryLog(e.target.value)}
                rows={8}
              />
              <div className="flex gap-2">
                <Button onClick={handleAddInjury} size="sm">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Entry
                </Button>
                 <Button onClick={handleSaveChanges} size="sm" variant="secondary">Save Log</Button>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1 space-y-6">
           <Card>
            <CardHeader>
              <CardTitle>Physical Metrics</CardTitle>
              <CardDescription>Track your physical development.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input id="height" defaultValue="180" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input id="weight" defaultValue="75" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="wingspan">Wingspan (cm)</Label>
                <Input id="wingspan" defaultValue="185" />
              </div>
              <Button onClick={handleSaveChanges} className="w-full">Update Metrics</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
