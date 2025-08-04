'use server';

/**
 * @fileOverview An AI agent for detecting waste types from an image and providing disposal recommendations.
 *
 * - detectWasteType - A function that handles the waste detection process.
 * - DetectWasteTypeInput - The input type for the detectWasteType function.
 * - DetectWasteTypeOutput - The return type for the detectWasteType function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectWasteTypeInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of waste, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectWasteTypeInput = z.infer<typeof DetectWasteTypeInputSchema>;

const DetectWasteTypeOutputSchema = z.object({
  materialTypes: z
    .array(z.string())
    .describe('The types of materials detected in the waste.'),
  disposalRecommendations: z
    .string()
    .describe('Recommendations for responsible disposal of the waste.'),
});
export type DetectWasteTypeOutput = z.infer<typeof DetectWasteTypeOutputSchema>;

export async function detectWasteType(input: DetectWasteTypeInput): Promise<DetectWasteTypeOutput> {
  return detectWasteTypeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectWasteTypePrompt',
  input: {schema: DetectWasteTypeInputSchema},
  output: {schema: DetectWasteTypeOutputSchema},
  prompt: `You are an expert in waste management and recycling.

You will analyze the image of the waste and identify the types of materials present. Based on the identified materials, you will provide responsible disposal recommendations.

Analyze the following image:
{{media url=photoDataUri}}

Respond with JSON output describing the \"materialTypes\" found in the image, and \"disposalRecommendations\" for the user. Be concise.`,
});

const detectWasteTypeFlow = ai.defineFlow(
  {
    name: 'detectWasteTypeFlow',
    inputSchema: DetectWasteTypeInputSchema,
    outputSchema: DetectWasteTypeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
