import type { GenerateAthleteFeedbackOutput } from '@/ai/flows/generate-athlete-feedback';

export type Assessment = GenerateAthleteFeedbackOutput & {
  id: string;
  date: string;
  sport: string;
  specificFocus?: string;
  videoUrl?: string; // Storing large data URIs can be inefficient, but ok for this demo.
};

export type Annotation = {
  id: string;
  timestamp: number;
  comment: string;
};
