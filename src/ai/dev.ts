import { config } from 'dotenv';
config();

import '@/ai/flows/generate-athlete-feedback.ts';
import '@/ai/flows/summarize-historical-progress.ts';
import '@/ai/flows/ai-coach-chat.ts';
