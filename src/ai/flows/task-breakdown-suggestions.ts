'use server';
/**
 * @fileOverview This file implements an AI flow to break down a main task into smaller sub-tasks.
 *
 * - taskBreakdownSuggestions - A function that handles the task breakdown process.
 * - TaskBreakdownInput - The input type for the taskBreakdownSuggestions function.
 * - TaskBreakdownOutput - The return type for the taskBreakdownSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TaskBreakdownInputSchema = z.object({
  taskTitle: z.string().describe('The main title of the task to be broken down.')
});
export type TaskBreakdownInput = z.infer<typeof TaskBreakdownInputSchema>;

const TaskBreakdownOutputSchema = z.object({
  subTasks: z.array(z.string()).describe('A list of suggested smaller, actionable sub-tasks.'),
  rationale: z.string().describe('A brief explanation of the breakdown and why these sub-tasks are suggested.')
});
export type TaskBreakdownOutput = z.infer<typeof TaskBreakdownOutputSchema>;

export async function taskBreakdownSuggestions(input: TaskBreakdownInput): Promise<TaskBreakdownOutput> {
  return taskBreakdownSuggestionsFlow(input);
}

const taskBreakdownPrompt = ai.definePrompt({
  name: 'taskBreakdownPrompt',
  input: {schema: TaskBreakdownInputSchema},
  output: {schema: TaskBreakdownOutputSchema},
  prompt: `You are an expert productivity assistant. Your goal is to help users break down complex tasks into smaller, more manageable, and actionable sub-tasks.

Analyze the following main task title and provide a list of sub-tasks and a brief rationale for the breakdown.

Main Task: "{{{taskTitle}}}"

Consider the following when generating sub-tasks:
- Each sub-task should be a distinct, actionable step.
- Sub-tasks should cover all necessary components to complete the main task.
- Keep the sub-tasks concise and clear.
- Provide a brief rationale explaining your breakdown strategy.`,
});

const taskBreakdownSuggestionsFlow = ai.defineFlow(
  {
    name: 'taskBreakdownSuggestionsFlow',
    inputSchema: TaskBreakdownInputSchema,
    outputSchema: TaskBreakdownOutputSchema,
  },
  async (input) => {
    const {output} = await taskBreakdownPrompt(input);
    return output!;
  }
);
