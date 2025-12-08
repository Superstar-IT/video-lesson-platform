import { useState } from 'react';

interface SaveCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, description: string) => void;
  selectedCount: number;
}

export default function SaveCourseModal({ isOpen, onClose, onSave, selectedCount }: SaveCourseModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSave(name.trim(), description.trim());
      setName('');
      setDescription('');
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-[1000] p-5"
      onClick={onClose}
    >
      <div
        className="card max-w-lg w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-5 text-gray-800 text-xl font-semibold">Save Course</h2>
        <p className="mb-5 text-gray-600 text-sm">
          Save {selectedCount} selected lesson{selectedCount !== 1 ? 's' : ''} as a new course.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="course-name" className="block mb-2 font-medium text-gray-700">
              Course Name *
            </label>
            <input
              id="course-name"
              type="text"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., React Fundamentals"
              required
              autoFocus
            />
          </div>

          <div className="mb-6">
            <label htmlFor="course-description" className="block mb-2 font-medium text-gray-700">
              Description (optional)
            </label>
            <textarea
              id="course-description"
              className="input resize-y font-inherit"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add a description for this course..."
              rows={4}
            />
          </div>

          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!name.trim()}
            >
              Save Course
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

