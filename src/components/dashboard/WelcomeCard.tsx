import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type WelcomeCardProps = {
  name: string;
};

export function WelcomeCard({ name }: WelcomeCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Welcome back, {name}! 👋</CardTitle>
        <CardDescription>Ready to keep learning today?</CardDescription>
      </CardHeader>
      <CardContent className="flex gap-3">
        <Button onClick={() => alert('Continue learning')}>Continue learning</Button>
        <Button variant="outline">Start revision</Button>
      </CardContent>
    </Card>
  );
}
