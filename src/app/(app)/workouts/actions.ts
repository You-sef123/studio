'use server';

import { z } from 'zod';
import { generateWorkoutPlan, type WorkoutPlanInput } from '@/ai/flows/personalized-workout-plans';

const actionSchema = z.object({
  fitnessGoals: z.string(),
  fitnessLevel: z.string(),
  availableEquipment: z.string(),
});

export async function generateWorkoutPlanAction(input: WorkoutPlanInput) {
  try {
    const validatedInput = actionSchema.parse(input);
    const output = await generateWorkoutPlan(validatedInput);
    return { success: true, data: output };
  } catch (error) {
    console.error('Error generating workout plan:', error);
    if (error instanceof z.ZodError) {
      return { success: false, error: 'Invalid input.' };
    }
    return { success: false, error: 'Failed to generate workout plan. Please try again.' };
  }
}
