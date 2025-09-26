
"use client";

import { useState } from 'react';
import { ArrowLeft, Search, UserPlus } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { mockAthletes } from '@/lib/coach-data';

export default function FindAthletesPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [sentRequests, setSentRequests] = useState<string[]>([]);

  const searchResults = searchTerm
    ? mockAthletes.filter(a =>
        a.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  const handleSendRequest = (athleteId: string, athleteName: string) => {
    setSentRequests(prev => [...prev, athleteId]);
    toast({
      title: "Request Sent",
      description: `Your connection request to ${athleteName} has been sent.`,
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
       <Button variant="outline" onClick={() => router.back()} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Find & Connect with Athletes</CardTitle>
          <CardDescription>Search for athletes by name, ID, or school to add them to your roster.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search by Name, ID, or School..."
              className="pl-10 text-base"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="mt-6 space-y-4">
            {searchResults.length > 0 ? (
              searchResults.map(athlete => (
                <div key={athlete.id} className="flex items-center justify-between p-3 rounded-lg border bg-card">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={athlete.avatarUrl} />
                      <AvatarFallback>{athlete.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{athlete.name}</p>
                      <p className="text-sm text-muted-foreground">{athlete.sport} | Age: {athlete.age}</p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleSendRequest(athlete.id, athlete.name)}
                    disabled={sentRequests.includes(athlete.id)}
                  >
                    <UserPlus className="mr-2 h-4 w-4" />
                    {sentRequests.includes(athlete.id) ? 'Request Sent' : 'Connect'}
                  </Button>
                </div>
              ))
            ) : searchTerm ? (
              <p className="text-center text-muted-foreground pt-4">No athletes found matching your search.</p>
            ) : (
                <p className="text-center text-muted-foreground pt-4">Start typing to search for athletes.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
