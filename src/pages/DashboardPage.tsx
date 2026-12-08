import { WelcomeCard } from '@/components/dashboard/WelcomeCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type DashboardPageProps = {
  userName: string;
};

export function DashboardPage({ userName }: DashboardPageProps) {
  return (
    <>
      <WelcomeCard name={userName} />
      <Card>
        <CardHeader>
          <CardTitle>Today's goal</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Finish 2 lessons and 1 revision check.</p>
        </CardContent>
      </Card>
    </>
  );
}
