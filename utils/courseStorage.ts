import { Course } from '@/types/course';

const COURSES_STORAGE_KEY = 'savedCourses';

export const getCourses = (): Course[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(COURSES_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveCourse = (course: Omit<Course, 'id' | 'createdAt' | 'updatedAt'>): Course => {
  const courses = getCourses();
  const newCourse: Course = {
    ...course,
    id: `course_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  courses.push(newCourse);
  localStorage.setItem(COURSES_STORAGE_KEY, JSON.stringify(courses));
  return newCourse;
};

export const updateCourse = (courseId: string, updates: Partial<Course>): Course | null => {
  const courses = getCourses();
  const index = courses.findIndex(c => c.id === courseId);
  if (index === -1) return null;
  
  courses[index] = {
    ...courses[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(COURSES_STORAGE_KEY, JSON.stringify(courses));
  return courses[index];
};

export const deleteCourse = (courseId: string): boolean => {
  const courses = getCourses();
  const filtered = courses.filter(c => c.id !== courseId);
  if (filtered.length === courses.length) return false;
  localStorage.setItem(COURSES_STORAGE_KEY, JSON.stringify(filtered));
  return true;
};

export const getCourse = (courseId: string): Course | null => {
  const courses = getCourses();
  return courses.find(c => c.id === courseId) || null;
};

