'use server';

import { z } from 'zod';
import { getMealSuggestions, type NutritionGuidanceInput } from '@/ai/flows/nutrition-guidance';

const actionSchema = z.object({
  dietaryPreferences: z.string(),
  workoutType: z.string(),
  goal: z.string(),
});

export async function getMealSuggestionsAction(input: NutritionGuidanceInput) {
  try {
    const validatedInput = actionSchema.parse(input);
    const output = await getMealSuggestions(validatedInput);
    return { success: true, data: output };
  } catch (error) {
    console.error('Error getting meal suggestions:', error);
    if (error instanceof z.ZodError) {
      return { success: false, error: 'Invalid input.' };
    }
    return { success: false, error: 'Failed to get meal suggestions. Please try again.' };
  }
}
