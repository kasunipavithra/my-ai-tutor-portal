import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export type Course = {
  id: number;
  title: string;
  subject: string;
};

type CourseListProps = {
  courses: Course[];
};

// CHILD component: it only displays the courses it receives as props.
export function CourseList({ courses }: CourseListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My courses ({courses.length})</CardTitle>
      </CardHeader>
      <CardContent>
        {courses.length === 0 ? (
          <p className="text-muted-foreground">No courses yet. Add one above.</p>
        ) : (
          <ul className="space-y-2">
            {courses.map((course) => (
              <li key={course.id} className="flex justify-between rounded-lg border px-4 py-3">
                <span className="font-medium">{course.title}</span>
                <span className="text-sm text-muted-foreground">{course.subject}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
