import { AppLayout } from '@/components/layout/AppLayout';
import { WelcomeCard } from '@/components/dashboard/WelcomeCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function App() {
  const userName = 'Kasuni'; // temporary: moves to mock data in M2, Context in M7

  return (
    <AppLayout userName={userName}>
      <WelcomeCard name={userName} />
      <Card>
        <CardHeader>
          <CardTitle>Today's goal - testing from windows</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Finish 2 lessons and 1 revision check.</p>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
