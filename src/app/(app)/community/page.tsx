import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquare, PlusCircle, ThumbsUp } from 'lucide-react';
import { placeholderImages } from '@/lib/placeholder-images.json';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

const forumPosts = [
  {
    id: 1,
    title: 'Best pre-workout snacks?',
    author: 'FitFoodie',
    avatarId: 'avatar-1',
    timestamp: '2 hours ago',
    replies: 12,
    likes: 34,
    tags: ['nutrition', 'discussion'],
    excerpt: 'Hey everyone, looking for some healthy and effective pre-workout snack ideas. What do you all eat before hitting the gym?'
  },
  {
    id: 2,
    title: 'Struggling with deadlift form - any tips?',
    author: 'LiftHeavy',
    avatarId: 'avatar-2',
    timestamp: '5 hours ago',
    replies: 8,
    likes: 21,
    tags: ['form check', 'strength'],
    excerpt: 'I feel like my back is rounding too much on heavier lifts. I have a video, can someone critique my form? Any advice is appreciated!'
  },
  {
    id: 3,
    title: 'My 3-month weight loss journey so far!',
    author: 'CardioQueen',
    avatarId: 'avatar-3',
    timestamp: '1 day ago',
    replies: 25,
    likes: 102,
    tags: ['progress', 'motivation'],
    excerpt: 'Just wanted to share my progress! Down 15lbs and feeling more energetic than ever. Consistency is key! Happy to share what worked for me.'
  },
  {
    id: 4,
    title: 'Yoga for recovery and flexibility',
    author: 'ZenMaster',
    avatarId: 'avatar-4',
    timestamp: '2 days ago',
    replies: 5,
    likes: 18,
    tags: ['yoga', 'recovery'],
    excerpt: 'How many of you incorporate yoga into your routine? I find it helps immensely with muscle soreness and preventing injuries. Let\'s discuss favorite poses!'
  },
];

const getAvatar = (id: string) => placeholderImages.find(p => p.id === id);

export default function CommunityPage() {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">Community Forum</h1>
          <p className="text-muted-foreground mt-1">Connect, share, and motivate each other.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Start New Discussion
        </Button>
      </div>
      
      <div className="relative">
        <Input placeholder="Search discussions..." className="pr-10" />
      </div>

      <div className="space-y-4">
        {forumPosts.map((post) => {
          const avatar = getAvatar(post.avatarId);
          return (
            <Card key={post.id} className="transition-shadow hover:shadow-md">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    {avatar && <AvatarImage src={avatar.imageUrl} alt={post.author} />}
                    <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="font-headline text-lg">{post.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Posted by {post.author} • {post.timestamp}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{post.excerpt}</p>
                <div className="mt-4 flex gap-2">
                  {post.tags.map(tag => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex justify-end gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <ThumbsUp className="h-4 w-4" />
                  <span>{post.likes} Likes</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  <span>{post.replies} Replies</span>
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
