'use server';

/**
 * @fileOverview AI-driven rental car recommendations based on user preferences.
 *
 * - generateRentalPlans - A function that generates rental plans with suggested locations and points of interest.
 * - RentalPlansInput - The input type for the generateRentalPlans function.
 * - RentalPlansOutput - The return type for the generateRentalPlans function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RentalPlansInputSchema = z.object({
  priceRange: z
    .string()
    .describe('The preferred price range for the rental car (e.g., Economy, Mid-Range, Luxury).'),
  comfortLevel: z
    .string()
    .describe('The desired comfort level (e.g., Basic, Comfortable, Premium).'),
  stylePreference: z
    .string()
    .describe('The preferred car style (e.g., Convertible, SUV, Sedan).'),
  interests: z
    .string()
    .describe('The user interests, such as beach, nightlife, family activities.'),
  durationDays: z
    .number()
    .describe('The duration of the rental period in days')
});
export type RentalPlansInput = z.infer<typeof RentalPlansInputSchema>;

const RentalPlansOutputSchema = z.object({
  rentalPlan: z.object({
    suggestedCar: z.string().describe('The suggested car model based on user preferences.'),
    locationsToVisit: z.array(z.string()).describe('A list of locations to visit in Miami.'),
    pointsOfInterest: z.array(z.string()).describe('A list of local points of interest.'),
    estimatedCost: z.number().describe('The estimated cost of the rental plan.'),
  }).describe('The generated rental plan.'),
});
export type RentalPlansOutput = z.infer<typeof RentalPlansOutputSchema>;

export async function generateRentalPlans(input: RentalPlansInput): Promise<RentalPlansOutput> {
  return generateRentalPlansFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRentalPlansPrompt',
  input: {schema: RentalPlansInputSchema},
  output: {schema: RentalPlansOutputSchema},
  prompt: `You are a rental car expert specializing in creating custom rental plans for users visiting Miami.

Based on the user's preferences, suggest a rental plan including a suitable car model, locations to visit, and local points of interest.  Include an estimated cost.  The response should be concise, professional, and enticing.

Price Range: {{{priceRange}}}
Comfort Level: {{{comfortLevel}}}
Style Preference: {{{stylePreference}}}
Interests: {{{interests}}}
Duration: {{{durationDays}}} days

Format the locations and points of interest as a bulleted list.
`,
});

const generateRentalPlansFlow = ai.defineFlow(
  {
    name: 'generateRentalPlansFlow',
    inputSchema: RentalPlansInputSchema,
    outputSchema: RentalPlansOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
