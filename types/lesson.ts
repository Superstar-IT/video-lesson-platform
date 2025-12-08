export interface Lesson {
  id: number;
  title: string;
  description: string;
  duration: number; // in minutes
  videoUrl: string;
  tags: string[];
}

