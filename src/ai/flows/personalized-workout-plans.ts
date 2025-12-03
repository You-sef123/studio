'use server';

/**
 * @fileOverview Personalized workout plan generation flow.
 *
 * - generateWorkoutPlan - A function that generates a personalized workout plan.
 * - WorkoutPlanInput - The input type for the generateWorkoutPlan function.
 * - WorkoutPlanOutput - The return type for the generateWorkoutPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WorkoutPlanInputSchema = z.object({
  fitnessGoals: z
    .string()
    .describe('The user fitness goals (e.g., lose weight, build muscle).'),
  fitnessLevel: z
    .string()
    .describe('The user current fitness level (e.g., beginner, intermediate, advanced).'),
  availableEquipment: z
    .string()
    .describe('The equipment available to the user (e.g., dumbbells, bench, no equipment).'),
});
export type WorkoutPlanInput = z.infer<typeof WorkoutPlanInputSchema>;

const WorkoutPlanOutputSchema = z.object({
  workoutPlan: z.string().describe('The personalized workout plan.'),
});
export type WorkoutPlanOutput = z.infer<typeof WorkoutPlanOutputSchema>;

export async function generateWorkoutPlan(input: WorkoutPlanInput): Promise<WorkoutPlanOutput> {
  return generateWorkoutPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWorkoutPlanPrompt',
  input: {schema: WorkoutPlanInputSchema},
  output: {schema: WorkoutPlanOutputSchema},
  prompt: `You are a personal trainer who generates personalized workout plans based on user input. Use a tone that is encouraging.

  Fitness Goals: {{{fitnessGoals}}}
  Fitness Level: {{{fitnessLevel}}}
  Available Equipment: {{{availableEquipment}}}

  Generate a workout plan tailored to the user's goals, fitness level, and available equipment. Provide clear instructions for each exercise.
  `,
});

const generateWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'generateWorkoutPlanFlow',
    inputSchema: WorkoutPlanInputSchema,
    outputSchema: WorkoutPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
