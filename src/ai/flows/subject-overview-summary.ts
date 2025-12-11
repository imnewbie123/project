'use server';

/**
 * @fileOverview AI-powered subject overview summarization flow.
 *
 * - subjectOverviewSummary - A function that generates a summary of a subject's main topics.
 * - SubjectOverviewSummaryInput - The input type for the subjectOverviewSummary function.
 * - SubjectOverviewSummaryOutput - The return type for the subjectOverviewSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SubjectOverviewSummaryInputSchema = z.object({
  subjectName: z.string().describe('The name of the subject to summarize.'),
  topicDetails: z.string().describe('Detailed information about the topics covered in the subject.'),
});
export type SubjectOverviewSummaryInput = z.infer<typeof SubjectOverviewSummaryInputSchema>;

const SubjectOverviewSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the main topics covered in the subject.'),
});
export type SubjectOverviewSummaryOutput = z.infer<typeof SubjectOverviewSummaryOutputSchema>;

export async function subjectOverviewSummary(input: SubjectOverviewSummaryInput): Promise<SubjectOverviewSummaryOutput> {
  return subjectOverviewSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'subjectOverviewSummaryPrompt',
  input: {schema: SubjectOverviewSummaryInputSchema},
  output: {schema: SubjectOverviewSummaryOutputSchema},
  prompt: `You are an AI assistant that specializes in summarizing educational subjects for middle school students.

  Subject Name: {{{subjectName}}}
  Topic Details: {{{topicDetails}}}

  Please provide a concise summary of the main topics covered in the subject, tailored for easy understanding by middle school students.`,
});

const subjectOverviewSummaryFlow = ai.defineFlow(
  {
    name: 'subjectOverviewSummaryFlow',
    inputSchema: SubjectOverviewSummaryInputSchema,
    outputSchema: SubjectOverviewSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
