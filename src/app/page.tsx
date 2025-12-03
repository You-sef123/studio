import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BarChart,
  Dumbbell,
  HeartPulse,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { placeholderImages } from '@/lib/placeholder-images.json';
import { Logo } from '@/components/icons';

const featureData = [
  {
    icon: <Dumbbell className="w-8 h-8" />,
    title: 'Personalized Workouts',
    description:
      'AI-crafted workout plans tailored to your goals, level, and equipment.',
  },
  {
    icon: <UtensilsCrossed className="w-8 h-8" />,
    title: 'Nutrition Guidance',
    description:
      'Get smart meal suggestions and nutritional info to fuel your body right.',
  },
  {
    icon: <BarChart className="w-8 h-8" />,
    title: 'Progress Tracking',
    description:
      'Log your workouts and visualize your journey to a stronger you.',
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Community Forum',
    description:
      'Connect with fellow fitness enthusiasts, share tips, and stay motivated.',
  },
];

export default function LandingPage() {
  const heroImage = placeholderImages.find(p => p.id === 'hero-gym');
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-headline text-foreground">
              FitnessFlow
            </span>
          </Link>
          <nav className="flex items-center gap-4">
            <Button asChild variant="ghost">
              <Link href="/dashboard">Launch App</Link>
            </Button>
            <Button asChild>
              <Link href="/membership">
                Join Now <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative h-[60vh] min-h-[500px] w-full md:h-[calc(100vh-4rem)]">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-foreground p-4">
            <div className="max-w-3xl animate-fade-in-up">
              <h1 className="text-4xl font-extrabold tracking-tight font-headline sm:text-5xl md:text-6xl lg:text-7xl">
                Unleash Your Inner{' '}
                <span className="text-primary">Athlete</span>
              </h1>
              <p className="mt-4 max-w-xl mx-auto text-lg md:text-xl text-foreground/80">
                Your ultimate fitness companion. AI-powered workouts, nutrition
                plans, and a community that inspires.
              </p>
              <div className="mt-8 flex justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/dashboard">
                    Start Your Journey
                    <HeartPulse className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
                Everything You Need to Succeed
              </h2>
              <p className="mt-4 text-lg text-foreground/80">
                FitnessFlow combines cutting-edge technology with proven fitness
                principles to help you achieve your goals faster.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {featureData.map(feature => (
                <div
                  key={feature.title}
                  className="transform transition-transform duration-300 hover:-translate-y-2"
                >
                  <Card className="h-full text-center bg-card/50 hover:bg-card hover:shadow-lg">
                    <CardHeader className="items-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                        {feature.icon}
                      </div>
                      <CardTitle className="font-headline">
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-foreground/80">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-secondary/50">
        <div className="container mx-auto py-6 px-4 md:px-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} FitnessFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
