
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, Video } from 'lucide-react';

import { generateAthleteFeedback } from '@/ai/flows/generate-athlete-feedback';
import { useAssessments } from '@/lib/hooks/use-assessments';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { LoadingSpinner } from '@/components/loading-spinner';
import { useLanguage } from '@/context/language-context';

const formSchema = z.object({
  sport: z.string().min(1, 'Please select a sport.'),
  specificFocus: z.string().optional(),
  video: z.instanceof(File).refine(file => file.size > 0, 'Please upload a video file.'),
});

const sports = ["Cricket", "Football", "Basketball", "Tennis", "Athletics", "Hockey"];

export default function NewAssessmentPage() {
  const router = useRouter();
  const { addAssessment } = useAssessments();
  const { toast } = useToast();
  const { t } = useLanguage();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sport: '',
      specificFocus: '',
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      form.setValue('video', file);
      setFileName(file.name);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsAnalyzing(true);
    try {
      const videoDataUri = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(values.video);
      });

      const result = await generateAthleteFeedback({
        sport: values.sport,
        specificFocus: values.specificFocus,
        videoDataUri: videoDataUri,
        athleteName: 'Athlete',
      });
      
      const newAssessment = addAssessment({ ...result, sport: values.sport, specificFocus: values.specificFocus });
      router.push(`/assessment/${newAssessment.id}`);

    } catch (error) {
      console.error('Analysis failed:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Something went wrong while analyzing your video. Please try again.',
      });
    } finally {
      setIsAnalyzing(false);
    }
  }

  if (isAnalyzing) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <LoadingSpinner className="w-16 h-16 text-primary mb-4" />
        <h2 className="text-2xl font-semibold mb-2">Analysis in Progress...</h2>
        <p className="text-muted-foreground max-w-md">Our AI is analyzing your performance. This may take a few moments. Please don't close this page.</p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card className="w-full max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Start New Assessment</CardTitle>
            <CardDescription>Upload a video of your performance to receive AI-driven analysis.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="video"
              render={() => (
                <FormItem>
                  <FormLabel>Performance Video</FormLabel>
                  <FormControl>
                    <div className="relative">
                       <Input 
                        id="video-upload"
                        type="file" 
                        accept="video/*" 
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                        onChange={handleFileChange} 
                      />
                      <label 
                        htmlFor="video-upload" 
                        className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted"
                      >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
                           {fileName ? (
                            <>
                              <Video className="w-10 h-10 mb-3 text-primary" />
                              <p className="mb-2 text-sm text-foreground"><span className="font-semibold">File Selected:</span></p>
                              <p className="text-xs text-muted-foreground">{fileName}</p>
                            </>
                          ) : (
                            <>
                              <Upload className="w-10 h-10 mb-3 text-muted-foreground" />
                              <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                              <p className="text-xs text-muted-foreground">MP4, MOV, AVI (MAX. 50MB)</p>
                             </>
                           )}
                        </div>
                      </label>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sport"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sport</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select the sport performed in the video" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {sports.map((sport) => (
                        <SelectItem key={sport} value={sport}>{sport}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="specificFocus"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Specific Focus (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., footwork during my cover drive, follow-through in my jump shot"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isAnalyzing}>
              {isAnalyzing ? "Analyzing..." : "Submit for Analysis"}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}
