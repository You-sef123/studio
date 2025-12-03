'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartTooltipContent } from '@/components/ui/chart';

const workoutHistory = [
  { date: '2024-07-15', exercise: 'Bench Press', sets: 3, reps: 8, weight: 135 },
  { date: '2024-07-15', exercise: 'Squat', sets: 4, reps: 5, weight: 225 },
  { date: '2024-07-13', exercise: 'Bench Press', sets: 3, reps: 7, weight: 135 },
  { date: '2024-07-13', exercise: 'Deadlift', sets: 1, reps: 5, weight: 275 },
  { date: '2024-07-11', exercise: 'Bench Press', sets: 3, reps: 6, weight: 130 },
];

const chartData = [
  { date: 'Jul 1', weight: 125 },
  { date: 'Jul 5', weight: 130 },
  { date: 'Jul 11', weight: 130 },
  { date: 'Jul 15', weight: 135 },
  { date: 'Jul 19', weight: 135 },
  { date: 'Jul 23', weight: 140 },
];

export default function ProgressPage() {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <h1 className="text-3xl font-bold font-headline">Progress Tracking</h1>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="font-headline">Log New Workout</CardTitle>
            <CardDescription>Add a completed exercise to your history.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="exercise">Exercise</Label>
              <Input id="exercise" placeholder="e.g., Bench Press" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sets">Sets</Label>
                <Input id="sets" type="number" placeholder="3" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reps">Reps</Label>
                <Input id="reps" type="number" placeholder="8" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (lbs)</Label>
                <Input id="weight" type="number" placeholder="135" />
              </div>
            </div>
            <Button className="w-full">
              <PlusCircle className="mr-2 h-4 w-4" />
              Log Exercise
            </Button>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline">Bench Press Progress</CardTitle>
            <CardDescription>Weight lifted over the last month.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => `${value} lbs`}
                />
                <Tooltip
                  cursor={{ fill: 'hsl(var(--accent))', radius: 'var(--radius)' }}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="weight" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Workout History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Exercise</TableHead>
                <TableHead className="text-center">Sets</TableHead>
                <TableHead className="text-center">Reps</TableHead>
                <TableHead className="text-right">Weight (lbs)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {workoutHistory.map((log, index) => (
                <TableRow key={index}>
                  <TableCell>{log.date}</TableCell>
                  <TableCell className="font-medium font-headline">{log.exercise}</TableCell>
                  <TableCell className="text-center">{log.sets}</TableCell>
                  <TableCell className="text-center">{log.reps}</TableCell>
                  <TableCell className="text-right font-mono">{log.weight}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
