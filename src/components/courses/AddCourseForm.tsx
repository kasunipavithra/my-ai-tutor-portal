import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type AddCourseFormProps = {
  onAddCourse: (title: string, subject: string) => void;
};

// CHILD component: a form that keeps its own input values in state,
// then hands the finished course to the parent through the onAddCourse prop.
export function AddCourseForm({ onAddCourse }: AddCourseFormProps) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page

    if (title.trim() === '' || subject.trim() === '') {
      setError('Please fill in both fields.');
      return;
    }

    onAddCourse(title.trim(), subject.trim()); // send the data up to the parent
    setTitle(''); // clear the form
    setSubject('');
    setError('');
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add a course</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="title">Course title</Label>
            <Input
              id="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Intro to Algebra"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              placeholder="e.g. Maths"
            />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button type="submit" className="self-start">
            Add course
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
