'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized athlete feedback
 * based on their performance video and provided information. It includes input and output schemas,
 * a prompt definition, and the flow implementation.
 *
 * @exports generateAthleteFeedback - The main function to trigger the feedback generation flow.
 * @exports GenerateAthleteFeedbackInput - The input type for the generateAthleteFeedback function.
 * @exports GenerateAthleteFeedbackOutput - The output type for the generateAthleteFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Input schema for the athlete feedback generation.
 */
const GenerateAthleteFeedbackInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      "A video of the athlete's performance, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  sport: z.string().describe('The sport the athlete is performing.'),
  athleteName: z.string().describe('The name of the athlete.'),
  specificFocus: z
    .string()
    .optional()
    .describe('Specific aspects of the performance to focus on.'),
});
export type GenerateAthleteFeedbackInput = z.infer<
  typeof GenerateAthleteFeedbackInputSchema
>;

/**
 * Output schema for the athlete feedback generation.
 */
const GenerateAthleteFeedbackOutputSchema = z.object({
  overallScore: z
    .number()
    .describe('An overall performance score out of 100.'),
  strengths: z.string().describe('A paragraph highlighting the athlete’s strengths.'),
  areasForImprovement:
    z.string().describe('Actionable tips for the athlete to improve.'),
  speed: z.number().describe('Speed score out of 100'),
  agility: z.number().describe('Agility score out of 100'),
  strength: z.number().describe('Strength score out of 100'),
  technique: z.number().describe('Technique score out of 100'),
});
export type GenerateAthleteFeedbackOutput = z.infer<
  typeof GenerateAthleteFeedbackOutputSchema
>;

/**
 * Wrapper function to trigger the generateAthleteFeedbackFlow.
 * @param input - The input to the flow.
 * @returns The output of the flow.
 */
export async function generateAthleteFeedback(
  input: GenerateAthleteFeedbackInput
): Promise<GenerateAthleteFeedbackOutput> {
  return generateAthleteFeedbackFlow(input);
}

/**
 * Prompt definition for generating athlete feedback.
 */
const generateAthleteFeedbackPrompt = ai.definePrompt({
  name: 'generateAthleteFeedbackPrompt',
  input: {schema: GenerateAthleteFeedbackInputSchema},
  output: {schema: GenerateAthleteFeedbackOutputSchema},
  prompt: `You are an expert sports analyst providing personalized feedback to athletes.

  Analyze the athlete's performance in the provided video and generate a report with the following:

  1.  Overall Performance Score: A score out of 100.
  2.  Key Metrics Breakdown:
      *   Speed: A score out of 100.
      *   Agility: A score out of 100.
      *   Strength: A score out of 100.
      *   Technique: A score out of 100.
  3.  Strengths: A short paragraph highlighting what the athlete did well.
  4.  Areas for Improvement: Actionable, constructive tips on how to improve.

  Consider the following information:
  * Athlete's Name: {{{athleteName}}}
  * Sport: {{{sport}}}
  * Specific Focus: {{{specificFocus}}}
  * Video: {{media url=videoDataUri}}
  \n\n  Ensure the feedback is motivational and easy to understand.\n`,
});

/**
 * Genkit flow definition for generating athlete feedback.
 */
const generateAthleteFeedbackFlow = ai.defineFlow(
  {
    name: 'generateAthleteFeedbackFlow',
    inputSchema: GenerateAthleteFeedbackInputSchema,
    outputSchema: GenerateAthleteFeedbackOutputSchema,
  },
  async input => {
    const {output} = await generateAthleteFeedbackPrompt(input);
    return output!;
  }
);
