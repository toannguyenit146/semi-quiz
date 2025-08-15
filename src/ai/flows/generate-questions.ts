'use server';
/**
 * @fileOverview AI flow for generating multiple-choice questions from uploaded documents.
 *
 * - generateQuestionsFromDocuments - A function that generates multiple-choice questions from uploaded documents.
 * - GenerateQuestionsFromDocumentsInput - The input type for the generateQuestionsFromDocuments function.
 * - GenerateQuestionsFromDocumentsOutput - The return type for the generateQuestionsFromDocuments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuestionsFromDocumentsInputSchema = z.object({
  documentContent: z
    .string()
    .describe('The content of the document to generate questions from.'),
  numberOfQuestions: z
    .number()
    .min(1)
    .max(10)
    .default(5)
    .describe('The number of questions to generate.'),
});
export type GenerateQuestionsFromDocumentsInput = z.infer<
  typeof GenerateQuestionsFromDocumentsInputSchema
>;

const GenerateQuestionsFromDocumentsOutputSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string().describe('The multiple-choice question.'),
      options: z.array(z.string()).describe('The possible answers.'),
      correctAnswer: z.string().describe('The correct answer.'),
    })
  ),
});
export type GenerateQuestionsFromDocumentsOutput = z.infer<
  typeof GenerateQuestionsFromDocumentsOutputSchema
>;

export async function generateQuestionsFromDocuments(
  input: GenerateQuestionsFromDocumentsInput
): Promise<GenerateQuestionsFromDocumentsOutput> {
  return generateQuestionsFromDocumentsFlow(input);
}

const generateQuestionsPrompt = ai.definePrompt({
  name: 'generateQuestionsPrompt',
  input: {schema: GenerateQuestionsFromDocumentsInputSchema},
  output: {schema: GenerateQuestionsFromDocumentsOutputSchema},
  prompt: `You are an expert in creating multiple-choice questions related to political, legal, and military topics.

  Based on the provided document content, generate {{numberOfQuestions}} multiple-choice questions.

  Each question should have 4 answer options, with one correct answer.

  Document Content: {{{documentContent}}}

  Format the output as a JSON object with a "questions" array. Each element in the "questions" array should have the following structure:
  {
  "question": "The question text",
  "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
  "correctAnswer": "The correct answer text"
  }

  Ensure that the questions are relevant to the document content and suitable for assessing knowledge in the specified domains.
  Do not include any additional information. Only return the valid JSON.`,
});

const generateQuestionsFromDocumentsFlow = ai.defineFlow(
  {
    name: 'generateQuestionsFromDocumentsFlow',
    inputSchema: GenerateQuestionsFromDocumentsInputSchema,
    outputSchema: GenerateQuestionsFromDocumentsOutputSchema,
  },
  async input => {
    const {output} = await generateQuestionsPrompt(input);
    return output!;
  }
);
