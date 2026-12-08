import { useState } from 'react';
import { AddCourseForm } from '@/components/courses/AddCourseForm';
import { CourseList } from '@/components/courses/CourseList';
import type { Course } from '@/components/courses/CourseList';

// PARENT component: it owns the list of courses (state)
// and shares it with its two children.
export function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([
    { id: 1, title: 'Intro to Algebra', subject: 'Maths' },
    { id: 2, title: 'Cells and Organisms', subject: 'Biology' },
  ]);

  // Passed down to the form. The form calls it to send a new course "up" to the parent.
  function handleAddCourse(title: string, subject: string) {
    const newCourse: Course = { id: Date.now(), title, subject };
    setCourses([...courses, newCourse]); // make a NEW array; never push into state directly
  }

  return (
    <>
      <h1 className="text-2xl font-semibold">Courses</h1>
      <AddCourseForm onAddCourse={handleAddCourse} />
      <CourseList courses={courses} />
    </>
  );
}
