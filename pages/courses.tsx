import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { Course } from '@/types/course';
import { getCourses, deleteCourse } from '@/utils/courseStorage';
import ToastContainer, { Toast } from '@/components/Toast';

export default function Courses() {
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = () => {
    const savedCourses = getCourses();
    setCourses(savedCourses);
  };

  const handleDelete = (courseId: string, courseName: string) => {
    if (confirm(`Are you sure you want to delete "${courseName}"?`)) {
      if (deleteCourse(courseId)) {
        loadCourses();
        addToast('Course deleted successfully', 'success');
      } else {
        addToast('Failed to delete course', 'error');
      }
    }
  };

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <>
      <Head>
        <title>My Courses - Video Lesson Platform</title>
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
          <div className="mb-6">
            <h2 className="mb-2 text-gray-800 text-3xl font-semibold">
              My Courses
            </h2>
            <p className="text-gray-600 text-base">
              View and manage your saved courses
            </p>
          </div>

          {courses.length === 0 ? (
            <div className="card text-center py-16 px-5">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="mb-3 text-gray-800 text-xl font-semibold">
                No courses yet
              </h3>
              <p className="mb-6 text-gray-600">
                Start selecting lessons from the catalog to create your first course!
              </p>
              <button
                onClick={() => router.push('/')}
                className="btn btn-primary"
              >
                Browse Lessons
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {courses.map(course => (
                <div
                  key={course.id}
                  className="card flex flex-col cursor-pointer transition-transform duration-200 hover:-translate-y-1"
                  onClick={() => router.push(`/courses/${course.id}`)}
                >
                  <div className="flex-1">
                    <h3 className="mb-3 text-gray-800 text-xl font-semibold">
                      {course.name}
                    </h3>
                    {course.description && (
                      <p className="mb-4 text-gray-600 text-sm leading-relaxed">
                        {course.description}
                      </p>
                    )}
                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                      <span>
                        📖 {course.lessonIds.length} lesson{course.lessonIds.length !== 1 ? 's' : ''}
                      </span>
                      <span>
                        📅 {formatDate(course.createdAt)}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-4 border-t border-gray-300">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/courses/${course.id}`);
                      }}
                      className="btn btn-primary flex-1 text-sm px-4 py-2"
                    >
                      View Course
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(course.id, course.name);
                      }}
                      className="btn btn-danger text-sm px-4 py-2"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  );
}

