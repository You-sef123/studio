'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Sparkles } from 'lucide-react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getMealSuggestionsAction } from './actions';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  dietaryPreferences: z.string().min(3, {
    message: 'Please describe your dietary preferences.',
  }),
  workoutType: z.enum(['cardio', 'strength', 'flexibility', 'rest day']),
  goal: z.enum(['weight loss', 'muscle gain', 'maintenance']),
});

type FormValues = z.infer<typeof formSchema>;
type NutritionOutput = {
    mealSuggestions: string;
    nutritionalInformation: string;
}

export default function NutritionPage() {
  const [nutritionData, setNutritionData] = useState<NutritionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      dietaryPreferences: 'No specific preferences',
      workoutType: 'strength',
      goal: 'muscle gain',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setError(null);
    setNutritionData(null);

    const result = await getMealSuggestionsAction(values);

    if (result.success && result.data) {
      setNutritionData(result.data);
    } else {
      setError(result.error || 'An unexpected error occurred.');
    }

    setIsLoading(false);
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8 animate-fade-in-up">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Fuel Your Body</CardTitle>
            <CardDescription>
              Get AI-powered meal suggestions to complement your workouts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="dietaryPreferences"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Dietary Preferences</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., Vegetarian, low-carb"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="workoutType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Today's Workout Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select workout type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="strength">Strength Training</SelectItem>
                          <SelectItem value="cardio">Cardio</SelectItem>
                          <SelectItem value="flexibility">Flexibility / Yoga</SelectItem>
                          <SelectItem value="rest day">Rest Day</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="goal"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Primary Goal</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your primary goal" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="muscle gain">Muscle Gain</SelectItem>
                          <SelectItem value="weight loss">Weight Loss</SelectItem>
                          <SelectItem value="maintenance">Maintenance</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Get Suggestions
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2 space-y-8">
        <Card className="flex-grow">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Meal Suggestions</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-40 space-y-4">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-muted-foreground">Cooking up some ideas...</p>
              </div>
            )}
            {error && <p className="text-destructive">{error}</p>}
            {nutritionData && (
              <div
                className="prose prose-sm dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{
                  __html: nutritionData.mealSuggestions.replace(/\n/g, '<br />'),
                }}
              />
            )}
            {!nutritionData && !isLoading && !error && (
              <div className="flex flex-col items-center justify-center text-center h-40 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">Your meal ideas will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
        
        <Card className="flex-grow">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Nutritional Information</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading && (
                <div className="flex flex-col items-center justify-center h-40 space-y-4">
                  <p className="text-muted-foreground">Calculating nutritional info...</p>
                </div>
            )}
            {error && <p className="text-destructive">{error}</p>}
            {nutritionData && (
              <div
                className="prose prose-sm dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{
                  __html: nutritionData.nutritionalInformation.replace(/\n/g, '<br />'),
                }}
              />
            )}
            {!nutritionData && !isLoading && !error && (
              <div className="flex flex-col items-center justify-center text-center h-40 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">Detailed nutritional info will be shown here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
