

"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UploadCloud, File, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { LoadingSpinner } from '@/components/loading-spinner';
import { AppLogo } from '@/components/app-logo';

type FileUploadState = {
  name: string | null;
};

export default function CoachVerificationPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [certification, setCertification] = useState<FileUploadState>({ name: null });
  const [affiliation, setAffiliation] = useState<FileUploadState>({ name: null });
  const [photoId, setPhotoId] = useState<FileUploadState>({ name: null });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setFile: React.Dispatch<React.SetStateAction<FileUploadState>>) => {
    if (e.target.files && e.target.files[0]) {
      setFile({ name: e.target.files[0].name });
    }
  };

  const handleSubmit = () => {
    if (!certification.name || !affiliation.name || !photoId.name) {
      toast({
        variant: 'destructive',
        title: 'Missing Documents',
        description: 'Please upload all three required documents.',
      });
      return;
    }
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      toast({
        title: 'Submission Successful',
        description: 'Your documents have been submitted for review.',
      });
      router.push('/pending-approval');
    }, 2000);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-2xl">
         <div className="mb-8 flex flex-col items-center text-center">
          <AppLogo className="h-12 w-12 mb-4 text-primary" />
          <h1 className="text-3xl font-bold font-headline text-primary">Tvaran</h1>
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle>Coach Verification Required</CardTitle>
            <CardDescription>
              To ensure the safety of our athletes, all coaches must be verified. Please upload the following documents.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FileUploadSlot
              id="coaching-cert"
              label="Coaching Certification (from SAI, etc.)"
              fileState={certification}
              onFileChange={(e) => handleFileChange(e, setCertification)}
            />
            <FileUploadSlot
              id="affiliation-proof"
              label="Proof of Affiliation (Letter from School/Club)"
              fileState={affiliation}
              onFileChange={(e) => handleFileChange(e, setAffiliation)}
            />
            <FileUploadSlot
              id="photo-id"
              label="Government-Issued Photo ID"
              fileState={photoId}
              onFileChange={(e) => handleFileChange(e, setPhotoId)}
            />

            <Button onClick={handleSubmit} className="w-full" disabled={isSubmitting}>
              {isSubmitting ? <LoadingSpinner className="mr-2" /> : null}
              {isSubmitting ? 'Submitting...' : 'Submit for Review'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

interface FileUploadSlotProps {
  id: string;
  label: string;
  fileState: FileUploadState;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function FileUploadSlot({ id, label, fileState, onFileChange }: FileUploadSlotProps) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium mb-2 block">{label}</label>
      <div className="relative">
        <input
          id={id}
          type="file"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={onFileChange}
        />
        <div className="flex items-center justify-center w-full h-24 border-2 border-dashed rounded-lg bg-card hover:bg-muted transition-colors">
          {fileState.name ? (
            <div className="text-green-600 flex items-center gap-2">
              <CheckCircle className="h-6 w-6" />
              <div>
                <p className="font-semibold">File Uploaded:</p>
                <p className="text-sm">{fileState.name}</p>
              </div>
            </div>
          ) : (
            <div className="text-center text-muted-foreground">
              <UploadCloud className="h-6 w-6 mx-auto mb-1" />
              <p className="text-sm font-semibold">Click to upload</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
