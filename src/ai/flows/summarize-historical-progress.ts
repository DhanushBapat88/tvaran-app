'use server';

/**
 * @fileOverview Summarizes the historical performance progress of an athlete.
 *
 * - summarizeHistoricalProgress - A function that generates a summary of the athlete's historical data.
 * - SummarizeHistoricalProgressInput - The input type for the summarizeHistoricalProgress function.
 * - SummarizeHistoricalProgressOutput - The return type for the summarizeHistoricalProgress function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeHistoricalProgressInputSchema = z.object({
  historicalData: z
    .string()
    .describe(
      'A JSON string containing the historical performance data of the athlete, including dates, scores, and metrics.'
    ),
});
export type SummarizeHistoricalProgressInput = z.infer<typeof SummarizeHistoricalProgressInputSchema>;

const SummarizeHistoricalProgressOutputSchema = z.object({
  summary: z.string().describe('A summary of the athlete\'s performance history.'),
});
export type SummarizeHistoricalProgressOutput = z.infer<typeof SummarizeHistoricalProgressOutputSchema>;

export async function summarizeHistoricalProgress(
  input: SummarizeHistoricalProgressInput
): Promise<SummarizeHistoricalProgressOutput> {
  return summarizeHistoricalProgressFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeHistoricalProgressPrompt',
  input: {schema: SummarizeHistoricalProgressInputSchema},
  output: {schema: SummarizeHistoricalProgressOutputSchema},
  prompt: `You are an AI assistant that summarizes the historical performance of an athlete.

  Analyze the following historical data and provide a concise summary, highlighting key improvements, trends, and areas where the athlete has shown significant progress.

  Historical Data: {{{historicalData}}}
  `,
});

const summarizeHistoricalProgressFlow = ai.defineFlow(
  {
    name: 'summarizeHistoricalProgressFlow',
    inputSchema: SummarizeHistoricalProgressInputSchema,
    outputSchema: SummarizeHistoricalProgressOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
