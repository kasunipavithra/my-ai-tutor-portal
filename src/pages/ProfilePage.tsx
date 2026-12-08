import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type ProfilePageProps = {
  userName: string;
};

export function ProfilePage({ userName }: ProfilePageProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <p>
          <span className="text-muted-foreground">Name:</span> {userName}
        </p>
      </CardContent>
    </Card>
  );
}
