import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { Course } from '@/types/course';
import { Lesson } from '@/types/lesson';
import { CourseWithLessons } from '@/types/course';
import { getCourse } from '@/utils/courseStorage';
import LessonModal from '@/components/LessonModal';

export default function CourseDetails() {
  const router = useRouter();
  const { id } = router.query;
  const [course, setCourse] = useState<CourseWithLessons | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isLessonModalOpen, setIsLessonModalOpen] = useState(false);

  useEffect(() => {
    if (id && typeof id === 'string') {
      loadCourse(id);
    }
  }, [id]);

  const loadCourse = async (courseId: string) => {
    try {
      setLoading(true);
      const savedCourse = getCourse(courseId);
      
      if (!savedCourse) {
        setError('Course not found');
        setLoading(false);
        return;
      }

      // Fetch all lessons
      const response = await fetch('/api/lessons');
      if (!response.ok) {
        throw new Error('Failed to fetch lessons');
      }
      const allLessons = await response.json() as Lesson[];

      // Filter lessons that are in the course
      const courseLessons = allLessons.filter(lesson =>
        savedCourse.lessonIds.includes(lesson.id)
      );

      setCourse({
        ...savedCourse,
        lessons: courseLessons,
      });
    } catch (err) {
      setError('Failed to load course. Please try again later.');
      console.error('Error loading course:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLessonClick = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setIsLessonModalOpen(true);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const getTotalDuration = () => {
    if (!course) return 0;
    return course.lessons.reduce((total, lesson) => total + lesson.duration, 0);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <>
      <Head>
        <title>{course ? course.name : 'Course Details'} - Video Lesson Platform</title>
      </Head>
      <div className="min-h-screen bg-gray-100">
        {/* Header */}
        <header className="bg-white shadow-sm mb-6">
          <div className="container flex justify-between items-center py-4 px-5">
            <div className="flex items-center gap-6">
              <h1 className="m-0 text-gray-800 text-2xl font-semibold">
                Video Lesson Platform
              </h1>
              <button
                onClick={() => router.push('/courses')}
                className="btn btn-secondary text-sm px-4 py-2"
              >
                My Courses
              </button>
              <button
                onClick={() => router.push('/')}
                className="btn btn-secondary text-sm px-4 py-2"
              >
                Browse Lessons
              </button>
            </div>
            <button
              onClick={() => {
                localStorage.removeItem('isAuthenticated');
                localStorage.removeItem('authToken');
                router.push('/login');
              }}
              className="btn btn-secondary"
            >
              Logout
            </button>
          </div>
        </header>

        <div className="container">
          {loading && (
            <div className="text-center py-10 text-gray-600">
              Loading course...
            </div>
          )}

          {error && (
            <div className="card bg-red-100 text-red-700 text-center p-5">
              {error}
            </div>
          )}

          {!loading && !error && course && (
            <>
              {/* Course Header */}
              <div className="card mb-6">
                <h2 className="mb-3 text-gray-800 text-3xl font-semibold">
                  {course.name}
                </h2>
                {course.description && (
                  <p className="mb-5 text-gray-600 text-base leading-relaxed">
                    {course.description}
                  </p>
                )}
                <div className="flex gap-6 flex-wrap pt-4 border-t border-gray-300">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">
                      Lessons
                    </div>
                    <div className="text-xl font-semibold text-gray-800">
                      {course.lessons.length}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">
                      Total Duration
                    </div>
                    <div className="text-xl font-semibold text-gray-800">
                      {formatDuration(getTotalDuration())}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">
                      Created
                    </div>
                    <div className="text-sm font-medium text-gray-600">
                      {formatDate(course.createdAt)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Lessons List */}
              <div className="mb-4">
                <h3 className="mb-4 text-gray-800 text-xl font-semibold">
                  Lessons ({course.lessons.length})
                </h3>
              </div>

              {course.lessons.length === 0 ? (
                <div className="card text-center py-10 text-gray-600">
                  This course has no lessons.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {course.lessons.map((lesson, index) => (
                    <div
                      key={lesson.id}
                      className="card cursor-pointer relative"
                      onClick={() => handleLessonClick(lesson)}
                    >
                      <div className="absolute top-3 right-3 bg-primary text-white rounded-full w-7 h-7 flex items-center justify-center text-xs font-semibold">
                        {index + 1}
                      </div>
                      <h3 className="mb-3 text-gray-800 text-lg font-semibold pr-10">
                        {lesson.title}
                      </h3>
                      <p className="mb-4 text-gray-600 text-sm leading-relaxed">
                        {lesson.description}
                      </p>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-sm text-gray-500 font-medium">
                          ⏱️ {formatDuration(lesson.duration)}
                        </span>
                      </div>
                      <div className="mt-3">
                        {lesson.tags.map(tag => (
                          <span key={tag} className="tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Lesson Preview Modal */}
      <LessonModal
        lesson={selectedLesson}
        isOpen={isLessonModalOpen}
        onClose={() => {
          setIsLessonModalOpen(false);
          setSelectedLesson(null);
        }}
      />
    </>
  );
}

