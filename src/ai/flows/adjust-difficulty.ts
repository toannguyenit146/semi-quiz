'use server';

/**
 * @fileOverview Adjusts the difficulty of questions based on user performance.
 *
 * - adjustDifficulty - A function that adjusts the difficulty of questions.
 * - AdjustDifficultyInput - The input type for the adjustDifficulty function.
 * - AdjustDifficultyOutput - The return type for the adjustDifficulty function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustDifficultyInputSchema = z.object({
  playerScore: z.number().describe('The player\'s current score.'),
  questionDifficulty: z.string().describe('The current difficulty of the questions (easy, medium, hard).'),
  questionsAnswered: z.number().describe('The total number of questions the player has answered.'),
});
export type AdjustDifficultyInput = z.infer<typeof AdjustDifficultyInputSchema>;

const AdjustDifficultyOutputSchema = z.object({
  newDifficulty: z.string().describe('The new difficulty level for the questions (easy, medium, hard).'),
  reason: z.string().describe('The reason for the difficulty adjustment.'),
});
export type AdjustDifficultyOutput = z.infer<typeof AdjustDifficultyOutputSchema>;

export async function adjustDifficulty(input: AdjustDifficultyInput): Promise<AdjustDifficultyOutput> {
  return adjustDifficultyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adjustDifficultyPrompt',
  input: {schema: AdjustDifficultyInputSchema},
  output: {schema: AdjustDifficultyOutputSchema},
  prompt: `You are an expert game designer, tasked with adjusting the difficulty of a quiz game based on player performance.

  Current Player Score: {{{playerScore}}}
  Current Question Difficulty: {{{questionDifficulty}}}
  Questions Answered: {{{questionsAnswered}}}

  Based on this information, determine if the question difficulty should be adjusted. The difficulty can be "easy", "medium", or "hard".

  Consider these factors:
  - If the player's score is very low and they have answered many questions, lower the difficulty.
  - If the player's score is very high and they have answered many questions, increase the difficulty.
  - If the player's score is average, maintain the current difficulty.

  Return the new difficulty level and a brief reason for the adjustment.
  `,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const adjustDifficultyFlow = ai.defineFlow(
  {
    name: 'adjustDifficultyFlow',
    inputSchema: AdjustDifficultyInputSchema,
    outputSchema: AdjustDifficultyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
