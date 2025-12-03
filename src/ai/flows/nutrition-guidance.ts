'use server';

/**
 * @fileOverview An AI agent for providing nutrition guidance.
 *
 * - getMealSuggestions - A function that provides meal suggestions based on user dietary preferences.
 * - NutritionGuidanceInput - The input type for the getMealSuggestions function.
 * - NutritionGuidanceOutput - The return type for the getMealSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NutritionGuidanceInputSchema = z.object({
  dietaryPreferences: z
    .string()
    .describe(
      'The dietary preferences of the user, e.g., vegetarian, vegan, gluten-free, etc.'
    ),
  workoutType: z.string().describe('The type of workout the user is doing.'),
  goal: z.string().describe('The fitness goal of the user, e.g., weight loss, muscle gain, etc.'),
});
export type NutritionGuidanceInput = z.infer<typeof NutritionGuidanceInputSchema>;

const NutritionGuidanceOutputSchema = z.object({
  mealSuggestions: z
    .string()
    .describe('A list of meal suggestions based on the user input.'),
  nutritionalInformation: z
    .string()
    .describe('Comprehensive nutritional information for the suggested meals.'),
});
export type NutritionGuidanceOutput = z.infer<typeof NutritionGuidanceOutputSchema>;

export async function getMealSuggestions(
  input: NutritionGuidanceInput
): Promise<NutritionGuidanceOutput> {
  return nutritionGuidanceFlow(input);
}

const nutritionGuidancePrompt = ai.definePrompt({
  name: 'nutritionGuidancePrompt',
  input: {schema: NutritionGuidanceInputSchema},
  output: {schema: NutritionGuidanceOutputSchema},
  prompt: `You are a nutrition expert. Provide meal suggestions and nutritional information based on the user's dietary preferences, workout type, and fitness goal.

Dietary Preferences: {{{dietaryPreferences}}}
Workout Type: {{{workoutType}}}
Goal: {{{goal}}}

Provide specific meal suggestions and comprehensive nutritional information to help the user complement their workouts with a suitable diet.`,
});

const nutritionGuidanceFlow = ai.defineFlow(
  {
    name: 'nutritionGuidanceFlow',
    inputSchema: NutritionGuidanceInputSchema,
    outputSchema: NutritionGuidanceOutputSchema,
  },
  async input => {
    const {output} = await nutritionGuidancePrompt(input);
    return output!;
  }
);
