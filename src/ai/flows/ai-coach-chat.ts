
'use server';
/**
 * @fileOverview A chatbot flow for the Tvaran AI Coach.
 *
 * - chatWithCoach - A function that handles the chat interaction.
 * - ChatWithCoachInput - The input type for the chatWithCoach function.
 * - ChatWithCoachOutput - The return type for the chatWithCoach function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatWithCoachInputSchema = z.object({
  message: z.string().describe('The user\'s message to the AI coach.'),
  assessmentHistory: z
    .string()
    .optional()
    .describe(
      'A JSON string of the user\'s assessment history for context.'
    ),
});
export type ChatWithCoachInput = z.infer<typeof ChatWithCoachInputSchema>;

const ChatWithCoachOutputSchema = z.object({
  reply: z.string().describe('The AI coach\'s response to the user.'),
});
export type ChatWithCoachOutput = z.infer<typeof ChatWithCoachOutputSchema>;

export async function chatWithCoach(
  input: ChatWithCoachInput
): Promise<ChatWithCoachOutput> {
  return chatWithCoachFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatWithCoachPrompt',
  input: {schema: ChatWithCoachInputSchema},
  output: {schema: ChatWithCoachOutputSchema},
  prompt: `You are the "Tvaran AI Coach", a friendly and knowledgeable assistant for athletes.

Your role is to help athletes understand their performance, answer their questions about sports and training, and motivate them.

Keep your responses concise, helpful, and encouraging.

{{#if assessmentHistory}}
Here is the athlete's recent performance data. Use it to answer questions about their performance and suggest goals.
Assessment History (JSON):
{{{assessmentHistory}}}
{{/if}}

User's message:
"{{{message}}}"

Your response:
`,
});

const chatWithCoachFlow = ai.defineFlow(
  {
    name: 'chatWithCoachFlow',
    inputSchema: ChatWithCoachInputSchema,
    outputSchema: ChatWithCoachOutputSchema,
  },
  async input => {
    // In a real application, you might add more complex logic here,
    // like retrieving specific data or calling other tools.
    const {output} = await prompt(input);
    return output!;
  }
);

    
