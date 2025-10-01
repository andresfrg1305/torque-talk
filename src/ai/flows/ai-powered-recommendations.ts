'use server';

/**
 * @fileOverview AI-powered motorcycle recommendation flow.
 *
 * This file defines a Genkit flow that takes user preferences as input and
 * returns a list of recommended motorcycle models.
 *
 * @exports {recommendMotorcycles} - The main function to trigger the flow.
 * @exports {MotorcycleRecommendationInput} - The input type for the flow.
 * @exports {MotorcycleRecommendationOutput} - The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MotorcycleRecommendationInputSchema = z.object({
  ridingStyle: z
    .string()
    .describe(
      'The preferred riding style of the user (e.g., sport, touring, off-road).'
    ),
  budget: z
    .number()
    .describe('The maximum budget the user is willing to spend on a motorcycle.'),
  intendedUse: z
    .string()
    .describe(
      'The intended use of the motorcycle (e.g., commuting, weekend rides, long trips).'
    ),
});

export type MotorcycleRecommendationInput = z.infer<
  typeof MotorcycleRecommendationInputSchema
>;

const MotorcycleRecommendationOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('A list of recommended motorcycle models.'),
});

export type MotorcycleRecommendationOutput = z.infer<
  typeof MotorcycleRecommendationOutputSchema
>;

export async function recommendMotorcycles(
  input: MotorcycleRecommendationInput
): Promise<MotorcycleRecommendationOutput> {
  return recommendMotorcyclesFlow(input);
}

const recommendMotorcyclesPrompt = ai.definePrompt({
  name: 'recommendMotorcyclesPrompt',
  input: {schema: MotorcycleRecommendationInputSchema},
  output: {schema: MotorcycleRecommendationOutputSchema},
  prompt: `You are an expert motorcycle advisor. Based on the user's preferences, recommend a list of motorcycle models.

Riding Style: {{{ridingStyle}}}
Budget: {{{budget}}}
Intended Use: {{{intendedUse}}}

Consider a wide range of motorcycle types and brands. Provide a diverse list of recommendations.`,
});

const recommendMotorcyclesFlow = ai.defineFlow(
  {
    name: 'recommendMotorcyclesFlow',
    inputSchema: MotorcycleRecommendationInputSchema,
    outputSchema: MotorcycleRecommendationOutputSchema,
  },
  async input => {
    const {output} = await recommendMotorcyclesPrompt(input);
    return output!;
  }
);
