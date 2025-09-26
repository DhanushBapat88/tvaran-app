

"use client"

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { mockAthletes } from '@/lib/coach-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Languages } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function CoachProfilePage() {
  const { toast } = useToast();
  const router = useRouter();

  const handleSaveChanges = () => {
    toast({
      title: "Settings Saved",
      description: "Your profile and notification settings have been updated.",
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
       <Button variant="outline" onClick={() => router.back()} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Button>

      <h1 className="text-3xl font-bold tracking-tight">Profile & Settings</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>My Profile</CardTitle>
          <CardDescription>Manage your personal and professional information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src="https://picsum.photos/seed/coach/200/200" alt="Coach" />
              <AvatarFallback>C</AvatarFallback>
            </Avatar>
            <div>
                <p className="text-xl font-semibold">Coach Taylor</p>
                <p className="text-muted-foreground">coach.taylor@school.edu</p>
                <p className="text-sm text-muted-foreground mt-1">Affiliation: Dillon High School</p>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Verification Status</Label>
            <div className="flex items-center gap-2">
                <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">Verified</Badge>
            </div>
            <p className="text-xs text-muted-foreground">Your identity has been confirmed.</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>My Roster</CardTitle>
          <CardDescription>A list of all athletes currently connected to you.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockAthletes.slice(0, 3).map(athlete => (
              <div key={athlete.id} className="flex items-center justify-between p-2 rounded-md border">
                <div className="flex items-center gap-3">
                   <Avatar className="h-10 w-10">
                      <AvatarImage src={athlete.avatarUrl} />
                      <AvatarFallback>{athlete.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-medium">{athlete.name}</p>
                        <p className="text-sm text-muted-foreground">{athlete.sport}</p>
                    </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => router.push(`/coach/athlete/${athlete.id}`)}>Manage</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>Control your application experience.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg border">
            <div>
              <Label>Language / भाषा</Label>
              <p className="text-xs text-muted-foreground">Change the application's display language.</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => router.push('/language-select?redirect=/coach/profile')}>
                <Languages className="mr-2 h-4 w-4" />
                Change Language
            </Button>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg border">
            <div>
              <Label htmlFor="new-assessment-notif">New Assessment Submitted</Label>
              <p className="text-xs text-muted-foreground">Get notified when one of your athletes submits a new video.</p>
            </div>
            <Switch id="new-assessment-notif" defaultChecked />
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg border">
            <div>
              <Label htmlFor="message-notif">New Direct Message</Label>
              <p className="text-xs text-muted-foreground">Receive an alert for new messages from athletes.</p>
            </div>
            <Switch id="message-notif" defaultChecked />
          </div>
           <div className="flex items-center justify-between p-3 rounded-lg border">
            <div>
              <Label htmlFor="platform-updates-notif">Platform Updates</Label>
              <p className="text-xs text-muted-foreground">Stay informed about new features and updates from Athyra.</p>
            </div>
            <Switch id="platform-updates-notif" />
          </div>
          <Button onClick={handleSaveChanges}>Save Settings</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>Manage your account security and sessions.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button variant="destructive" onClick={() => router.push('/')}>Log Out</Button>
        </CardContent>
      </Card>
    </div>
  );
}
