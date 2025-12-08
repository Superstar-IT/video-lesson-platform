import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { Lesson } from '@/types/lesson';
import ToastContainer, { Toast } from '@/components/Toast';
import LessonModal from '@/components/LessonModal';
import SaveCourseModal from '@/components/SaveCourseModal';
import Pagination from '@/components/Pagination';
import { saveCourse } from '@/utils/courseStorage';

export default function Home() {
  const router = useRouter();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [filteredLessons, setFilteredLessons] = useState<Lesson[]>([]);
  const [selectedLessons, setSelectedLessons] = useState<Set<number>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isLessonModalOpen, setIsLessonModalOpen] = useState(false);
  const [isSaveCourseModalOpen, setIsSaveCourseModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);

  useEffect(() => {
    fetchLessons();
  }, []);

  useEffect(() => {
    filterLessons();
    setCurrentPage(1); // Reset to first page when filters change
  }, [lessons, searchQuery, selectedTags]);

  // Ensure current page is valid after filtering
  useEffect(() => {
    const maxPage = Math.ceil(filteredLessons.length / itemsPerPage) || 1;
    if (currentPage > maxPage) {
      setCurrentPage(1);
    }
  }, [filteredLessons.length, itemsPerPage, currentPage]);

  // Calculate paginated lessons
  const paginatedLessons = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredLessons.slice(startIndex, endIndex);
  }, [filteredLessons, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredLessons.length / itemsPerPage);
  const showingFrom = filteredLessons.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const showingTo = Math.min(currentPage * itemsPerPage, filteredLessons.length);

  const fetchLessons = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/lessons');
      if (!response.ok) {
        throw new Error('Failed to fetch lessons');
      }
      const data = await response.json();
      setLessons(data);
      setFilteredLessons(data);
    } catch (err) {
      setError('Failed to load lessons. Please try again later.');
      console.error('Error fetching lessons:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterLessons = () => {
    let filtered = [...lessons];

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(lesson =>
        lesson.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by tags (show lessons that have ANY of the selected tags)
    if (selectedTags.size > 0) {
      filtered = filtered.filter(lesson =>
        lesson.tags.some(tag => selectedTags.has(tag))
      );
    }

    setFilteredLessons(filtered);
  };

  const toggleLessonSelection = (lessonId: number, e?: React.MouseEvent | React.ChangeEvent<HTMLInputElement>) => {
    if (e) {
      e.stopPropagation();
    }
    const newSelected = new Set(selectedLessons);
    if (newSelected.has(lessonId)) {
      newSelected.delete(lessonId);
    } else {
      newSelected.add(lessonId);
    }
    setSelectedLessons(newSelected);
  };

  const handleLessonClick = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setIsLessonModalOpen(true);
  };

  const handleSaveCourse = (name: string, description: string) => {
    try {
      saveCourse({
        name,
        description,
        lessonIds: Array.from(selectedLessons),
      });
      addToast('Course saved successfully!', 'success');
      setSelectedLessons(new Set());
    } catch (err) {
      addToast('Failed to save course. Please try again.', 'error');
    }
  };

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const toggleTagSelection = (tag: string) => {
    const newSelected = new Set(selectedTags);
    if (newSelected.has(tag)) {
      newSelected.delete(tag);
    } else {
      newSelected.add(tag);
    }
    setSelectedTags(newSelected);
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('authToken');
    router.push('/login');
  };

  // Get all unique tags
  const allTags = Array.from(new Set(lessons.flatMap(lesson => lesson.tags))).sort();

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <>
      <Head>
        <title>Lesson Catalog - Video Lesson Platform</title>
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
            </div>
            <div className="flex gap-3 items-center">
              {selectedLessons.size > 0 && (
                <>
                  <span className="px-4 py-2 bg-primary text-white rounded-full text-sm font-medium">
                    {selectedLessons.size} lesson{selectedLessons.size !== 1 ? 's' : ''} selected
                  </span>
                  <button
                    onClick={() => setIsSaveCourseModalOpen(true)}
                    className="btn btn-success text-sm px-4 py-2"
                  >
                    Save as Course
                  </button>
                  <button
                    onClick={() => setSelectedLessons(new Set())}
                    className="btn btn-secondary text-sm px-4 py-2"
                  >
                    Clear Selection
                  </button>
                </>
              )}
              <button onClick={handleLogout} className="btn btn-secondary">
                Logout
              </button>
            </div>
          </div>
        </header>

        <div className="container">
          {/* Filters */}
          <div className="card mb-6">
            <h2 className="mb-4 text-gray-800 text-xl font-semibold">Filters</h2>
            <div className="flex gap-4 flex-wrap mb-4">
              <div className="flex-1 min-w-[250px]">
                <label htmlFor="search" className="block mb-2 font-medium text-gray-700">
                  Search by Title
                </label>
                <input
                  id="search"
                  type="text"
                  className="input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search lessons..."
                />
              </div>
            </div>
            <div>
              <label className="block mb-3 font-medium text-gray-700">
                Filter by Tags (Select multiple)
              </label>
              <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-md border border-gray-300">
                {allTags.map(tag => (
                  <label
                    key={tag}
                    className={`flex items-center cursor-pointer px-3 py-1.5 rounded-full text-sm transition-all duration-200 select-none ${
                      selectedTags.has(tag)
                        ? 'bg-primary text-white border border-primary font-medium'
                        : 'bg-white text-gray-800 border border-gray-300 font-normal'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedTags.has(tag)}
                      onChange={() => toggleTagSelection(tag)}
                      className="mr-1.5 cursor-pointer w-4 h-4"
                    />
                    {tag.charAt(0).toUpperCase() + tag.slice(1)}
                  </label>
                ))}
              </div>
            </div>
            <div className="flex gap-3 mt-3 flex-wrap">
              {filteredLessons.length > 0 && (
                <button
                  onClick={() => {
                    const allFilteredIds = new Set(filteredLessons.map(l => l.id));
                    const allSelected = filteredLessons.every(l => selectedLessons.has(l.id));
                    if (allSelected) {
                      // Deselect all filtered lessons
                      const newSelected = new Set(selectedLessons);
                      filteredLessons.forEach(l => newSelected.delete(l.id));
                      setSelectedLessons(newSelected);
                    } else {
                      // Select all filtered lessons
                      const newSelected = new Set(selectedLessons);
                      filteredLessons.forEach(l => newSelected.add(l.id));
                      setSelectedLessons(newSelected);
                    }
                  }}
                  className="btn btn-secondary text-sm px-4 py-2"
                >
                  {filteredLessons.every(l => selectedLessons.has(l.id)) ? 'Deselect All' : 'Select All'} ({filteredLessons.length})
                </button>
              )}
              {(searchQuery || selectedTags.size > 0) && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedTags(new Set());
                  }}
                  className="btn btn-secondary text-sm px-4 py-2"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-10 text-gray-600">
              Loading lessons...
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="card bg-red-100 text-red-700 text-center p-5">
              {error}
            </div>
          )}

          {/* Lessons Grid */}
          {!loading && !error && (
            <>
              <div className="flex justify-between items-center mb-4 flex-wrap gap-3">
                <div className="text-gray-600 text-sm">
                  {filteredLessons.length > 0 ? (
                    <>Showing {showingFrom} to {showingTo} of {filteredLessons.length} lesson{filteredLessons.length !== 1 ? 's' : ''} (Total: {lessons.length})</>
                  ) : (
                    <>No lessons found (Total: {lessons.length})</>
                  )}
                </div>
                {filteredLessons.length > 0 && (
                  <div className="flex items-center gap-2">
                    <label htmlFor="items-per-page" className="text-sm text-gray-600">
                      Items per page:
                    </label>
                    <select
                      id="items-per-page"
                      value={itemsPerPage}
                      onChange={(e) => {
                        setItemsPerPage(Number(e.target.value));
                        setCurrentPage(1);
                      }}
                      className="px-3 py-1.5 border border-gray-300 rounded-md text-sm cursor-pointer"
                    >
                      <option value={6}>6</option>
                      <option value={9}>9</option>
                      <option value={12}>12</option>
                      <option value={18}>18</option>
                      <option value={24}>24</option>
                    </select>
                  </div>
                )}
              </div>
              {filteredLessons.length === 0 ? (
                <div className="card text-center py-10 text-gray-600">
                  No lessons found matching your criteria.
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {paginatedLessons.map(lesson => (
                    <div
                      key={lesson.id}
                      className={`card relative cursor-pointer ${
                        selectedLessons.has(lesson.id) 
                          ? 'border-2 border-primary' 
                          : 'border border-gray-300'
                      }`}
                      onClick={() => handleLessonClick(lesson)}
                    >
                      <div className="absolute top-3 right-3 z-10">
                        <input
                          type="checkbox"
                          checked={selectedLessons.has(lesson.id)}
                          onChange={(e) => toggleLessonSelection(lesson.id, e)}
                          onClick={(e) => e.stopPropagation()}
                          className="w-5 h-5 cursor-pointer"
                        />
                      </div>
                      <h3 className="mb-3 text-gray-800 text-lg font-semibold pr-8">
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
                  
                  {/* Pagination */}
                  {totalPages > 1 && (
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={setCurrentPage}
                      totalItems={filteredLessons.length}
                      itemsPerPage={itemsPerPage}
                      showingFrom={showingFrom}
                      showingTo={showingTo}
                    />
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* Lesson Preview Modal */}
      <LessonModal
        lesson={selectedLesson}
        isOpen={isLessonModalOpen}
        onClose={() => {
          setIsLessonModalOpen(false);
          setSelectedLesson(null);
        }}
      />

      {/* Save Course Modal */}
      <SaveCourseModal
        isOpen={isSaveCourseModalOpen}
        onClose={() => setIsSaveCourseModalOpen(false)}
        onSave={handleSaveCourse}
        selectedCount={selectedLessons.size}
      />
    </>
  );
}

