'use server';

/**
 * @fileOverview Provides personalized rental car recommendations based on user preferences.
 *
 * - getRentalRecommendations - A function that generates rental recommendations.
 * - RentalRecommendationInput - The input type for the getRentalRecommendations function.
 * - RentalRecommendationOutput - The return type for the getRentalRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RentalRecommendationInputSchema = z.object({
  preferences: z
    .string()
    .describe(
      'User preferences for rental car, including price range, comfort, style, and any other relevant details.'
    ),
});
export type RentalRecommendationInput = z.infer<typeof RentalRecommendationInputSchema>;

const RentalRecommendationOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('AI-driven rental car recommendations based on user preferences.'),
  rentalPlan: z
    .string()
    .describe(
      'A detailed rental plan including locations to visit and local points of interest, tailored to user preferences.'
    ),
});
export type RentalRecommendationOutput = z.infer<typeof RentalRecommendationOutputSchema>;

export async function getRentalRecommendations(
  input: RentalRecommendationInput
): Promise<RentalRecommendationOutput> {
  return rentalRecommendationFlow(input);
}

const rentalRecommendationPrompt = ai.definePrompt({
  name: 'rentalRecommendationPrompt',
  input: {schema: RentalRecommendationInputSchema},
  output: {schema: RentalRecommendationOutputSchema},
  prompt: `You are an AI travel assistant specializing in providing personalized rental car recommendations and travel plans.

  Based on the user's preferences, suggest the most suitable rental car options and create a detailed rental plan, including locations to visit and local points of interest.

  User Preferences: {{{preferences}}}

  Respond in the following format:
  {
    "recommendations": "rental car recommendations",
    "rentalPlan": "detailed rental plan with locations to visit"
  }`,
});

const rentalRecommendationFlow = ai.defineFlow(
  {
    name: 'rentalRecommendationFlow',
    inputSchema: RentalRecommendationInputSchema,
    outputSchema: RentalRecommendationOutputSchema,
  },
  async input => {
    const {output} = await rentalRecommendationPrompt(input);
    return output!;
  }
);
