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
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { generateWorkoutPlanAction } from './actions';

const formSchema = z.object({
  fitnessGoals: z.string().min(10, {
    message: 'Please describe your fitness goals in a bit more detail.',
  }),
  fitnessLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  availableEquipment: z.string().min(3, {
    message: 'Please list the equipment you have available.',
  }),
});

type FormValues = z.infer<typeof formSchema>;

export default function WorkoutsPage() {
  const [workoutPlan, setWorkoutPlan] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fitnessGoals: '',
      fitnessLevel: 'beginner',
      availableEquipment: 'No equipment',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setError(null);
    setWorkoutPlan(null);

    const result = await generateWorkoutPlanAction(values);

    if (result.success && result.data) {
      setWorkoutPlan(result.data.workoutPlan);
    } else {
      setError(result.error || 'An unexpected error occurred.');
    }

    setIsLoading(false);
  }

  return (
    <div className="grid md:grid-cols-2 gap-8 animate-fade-in-up">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Create Your Workout</CardTitle>
          <CardDescription>
            Tell us about your goals, and our AI will generate a personalized workout plan for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="fitnessGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fitness Goals</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Lose weight and improve cardiovascular health."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="fitnessLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fitness Level</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your fitness level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="availableEquipment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Available Equipment</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Dumbbells, resistance bands, a yoga mat."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Plan
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="flex flex-col">
        <Card className="flex-grow">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Your AI-Generated Plan</CardTitle>
            <CardDescription>
              Your personalized workout plan will appear here.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-64 space-y-4">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-muted-foreground">Crafting your perfect workout...</p>
              </div>
            )}
            {error && <p className="text-destructive">{error}</p>}
            {workoutPlan && (
              <div
                className="prose prose-sm dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{
                  __html: workoutPlan.replace(/\n/g, '<br />'),
                }}
              />
            )}
            {!workoutPlan && !isLoading && !error && (
              <div className="flex flex-col items-center justify-center text-center h-64 border-2 border-dashed rounded-lg">
                <Sparkles className="h-10 w-10 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Your plan is waiting.</p>
                <p className="text-sm text-muted-foreground/80">Fill out the form to get started.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
