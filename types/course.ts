import { Lesson } from './lesson';

export interface Course {
  id: string;
  name: string;
  description?: string;
  lessonIds: number[];
  createdAt: string;
  updatedAt: string;
}

export interface CourseWithLessons extends Course {
  lessons: Lesson[];
}

