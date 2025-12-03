import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const membershipTiers = [
  {
    name: 'Basic',
    price: '$19',
    period: '/month',
    description: 'For those getting started on their fitness journey.',
    features: [
      'Access to all gym equipment',
      'Basic progress tracking',
      'Community forum access',
    ],
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$39',
    period: '/month',
    description: 'Unlock your full potential with AI-powered tools.',
    features: [
      'All Basic features',
      'AI Personalized Workout Plans',
      'AI Nutrition Guidance',
      'Advanced progress tracking & analytics',
      'Access to all group classes',
    ],
    highlight: true,
  },
  {
    name: 'Ultimate',
    price: '$79',
    period: '/month',
    description: 'The complete package for the dedicated athlete.',
    features: [
      'All Pro features',
      'Weekly check-ins with a personal trainer',
      'Priority booking for classes',
      'Guest passes (2 per month)',
    ],
    highlight: false,
  },
];

export default function MembershipPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl font-bold font-headline sm:text-5xl">Choose Your Plan</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Find the perfect membership to match your fitness ambitions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-start">
        {membershipTiers.map((tier) => (
          <Card
            key={tier.name}
            className={cn(
              'flex flex-col h-full',
              tier.highlight && 'border-primary shadow-lg scale-105'
            )}
          >
            <CardHeader className="text-center">
              {tier.highlight && (
                <div className="text-sm font-bold text-primary tracking-widest uppercase mb-2">Most Popular</div>
              )}
              <CardTitle className="text-3xl font-headline">{tier.name}</CardTitle>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-bold">{tier.price}</span>
                <span className="text-muted-foreground">{tier.period}</span>
              </div>
              <CardDescription className="pt-2">{tier.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-3">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={tier.highlight ? 'default' : 'secondary'}>
                Sign Up
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
