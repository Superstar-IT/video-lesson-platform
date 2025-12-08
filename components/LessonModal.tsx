import { Lesson } from '@/types/lesson';

interface LessonModalProps {
  lesson: Lesson | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function LessonModal({ lesson, isOpen, onClose }: LessonModalProps) {
  if (!isOpen || !lesson) return null;

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-[1000] p-5"
      onClick={onClose}
    >
      <div
        className="card max-w-2xl w-full max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-transparent border-none text-3xl cursor-pointer text-gray-600 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200 hover:bg-gray-100 hover:text-gray-800"
        >
          ×
        </button>

        <h2 className="mb-4 text-gray-800 pr-10 text-xl font-semibold">
          {lesson.title}
        </h2>

        <div className="mb-4">
          <span className="text-sm text-gray-500 font-medium inline-flex items-center gap-1.5">
            ⏱️ {formatDuration(lesson.duration)}
          </span>
        </div>

        <p className="mb-5 text-gray-600 text-base leading-relaxed">
          {lesson.description}
        </p>

        <div className="mb-5">
          <h3 className="mb-3 text-base text-gray-800 font-semibold">Tags:</h3>
          <div className="flex flex-wrap gap-2">
            {lesson.tags.map(tag => (
              <span key={tag} className="tag">
                {tag.charAt(0).toUpperCase() + tag.slice(1)}
              </span>
            ))}
          </div>
        </div>

        <div className="p-4 bg-gray-50 rounded-md mt-5">
          <h3 className="mb-2 text-sm text-gray-600 font-medium">Video URL:</h3>
          <a
            href={lesson.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary no-underline break-all text-sm hover:underline"
          >
            {lesson.videoUrl}
          </a>
        </div>
      </div>
    </div>
  );
}

