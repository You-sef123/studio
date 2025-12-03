import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { placeholderImages } from '@/lib/placeholder-images.json';

const classes = [
  {
    name: 'Sunrise Yoga',
    time: '7:00 AM - 8:00 AM',
    instructor: 'Alex Johnson',
    difficulty: 'Beginner',
    image: placeholderImages.find(p => p.id === 'class-yoga'),
  },
  {
    name: 'HIIT Blast',
    time: '9:00 AM - 9:45 AM',
    instructor: 'Maria Garcia',
    difficulty: 'Intermediate',
    image: placeholderImages.find(p => p.id === 'class-hiit'),
  },
  {
    name: 'Cycle Fusion',
    time: '12:00 PM - 1:00 PM',
    instructor: 'Sam Chen',
    difficulty: 'Advanced',
    image: placeholderImages.find(p => p.id === 'class-spinning'),
  },
  {
    name: 'Strength & Conditioning',
    time: '5:00 PM - 6:00 PM',
    instructor: 'David Lee',
    difficulty: 'Intermediate',
    image: placeholderImages.find(p => p.id === 'hero-gym'),
  },
  {
    name: 'Evening Flow Yoga',
    time: '7:00 PM - 8:00 PM',
    instructor: 'Priya Patel',
    difficulty: 'All Levels',
    image: placeholderImages.find(p => p.id === 'class-yoga'),
  },
];

export default function SchedulePage() {
  const getBadgeVariant = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner':
        return 'secondary';
      case 'intermediate':
        return 'default';
      case 'advanced':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  return (
    <div className="animate-fade-in-up">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Class Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[250px]">Class</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Instructor</TableHead>
                  <TableHead>Difficulty</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {classes.map((cls, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-4">
                        {cls.image && (
                          <Image
                            src={cls.image.imageUrl}
                            alt={cls.image.description}
                            width={80}
                            height={60}
                            className="rounded-md object-cover"
                            data-ai-hint={cls.image.imageHint}
                          />
                        )}
                        <span className="font-headline">{cls.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{cls.time}</TableCell>
                    <TableCell>{cls.instructor}</TableCell>
                    <TableCell>
                      <Badge variant={getBadgeVariant(cls.difficulty) as any}>
                        {cls.difficulty}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button>Book Now</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
