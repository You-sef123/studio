import Link from 'next/link';
import { ArrowRight, BarChart2, Dumbbell, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export default function DashboardPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
      </div>
      <p className="text-muted-foreground mt-2">Welcome back! Here's your fitness snapshot.</p>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium font-headline">Today's Goal</CardTitle>
            <Dumbbell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Full Body Strength</div>
            <p className="text-xs text-muted-foreground">7 of 10 exercises completed</p>
            <Progress value={70} className="mt-4" />
          </CardContent>
        </Card>

        <Card className="transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium font-headline">Calories</CardTitle>
            <UtensilsCrossed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,890 / 2,500 kcal</div>
            <p className="text-xs text-muted-foreground">Good progress, keep it up!</p>
             <Progress value={1890/2500 * 100} className="mt-4" />
          </CardContent>
        </Card>

        <Card className="transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium font-headline">Weekly Progress</CardTitle>
            <BarChart2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4/5 Workouts</div>
            <p className="text-xs text-muted-foreground">+1 since last week</p>
             <Progress value={80} className="mt-4" />
          </CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Quick Actions</CardTitle>
            <CardDescription>What do you want to do today?</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
             <Link href="/workouts">
              <Card className="h-full flex flex-col justify-center items-center text-center p-6 hover:bg-accent hover:text-accent-foreground transition-colors">
                <Dumbbell className="h-8 w-8 mb-2 text-primary" />
                <h3 className="font-semibold font-headline">New Workout Plan</h3>
                <p className="text-sm text-muted-foreground">Generate a fresh AI workout.</p>
              </Card>
            </Link>
             <Link href="/progress">
              <Card className="h-full flex flex-col justify-center items-center text-center p-6 hover:bg-accent hover:text-accent-foreground transition-colors">
                <BarChart2 className="h-8 w-8 mb-2 text-primary" />
                <h3 className="font-semibold font-headline">Log a Workout</h3>
                <p className="text-sm text-muted-foreground">Track your progress.</p>
              </Card>
            </Link>
            <Link href="/nutrition">
              <Card className="h-full flex flex-col justify-center items-center text-center p-6 hover:bg-accent hover:text-accent-foreground transition-colors">
                <UtensilsCrossed className="h-8 w-8 mb-2 text-primary" />
                <h3 className="font-semibold font-headline">Get Meal Ideas</h3>
                <p className="text-sm text-muted-foreground">AI-powered nutrition advice.</p>
              </Card>
            </Link>
             <Link href="/schedule">
              <Card className="h-full flex flex-col justify-center items-center text-center p-6 hover:bg-accent hover:text-accent-foreground transition-colors">
                <ArrowRight className="h-8 w-8 mb-2 text-primary" />
                <h3 className="font-semibold font-headline">See All Features</h3>
                <p className="text-sm text-muted-foreground">Explore the app.</p>
              </Card>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
