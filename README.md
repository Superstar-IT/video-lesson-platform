# Video Lesson Platform

A full-stack web application where students can browse video lessons and assemble their own custom course by selecting multiple lessons.

## 🚀 Live Demo

**Try it out:** [View Live Demo](https://video-lesson-platform.vercel.app/)

**Demo Credentials:**
- Email: `student@example.com`
- Password: `password`

## Tech Stack

### Frontend & Backend
- **Next.js 14** - React framework with built-in API routes
- **TypeScript** - Type-safe development
- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework for styling

### Data Storage
- **JSON File** - Dummy data stored in `/data/lessons.json`
- **PostgreSQL** - Planned for future implementation (not yet integrated)

## Project Structure

```
/
├── components/
│   ├── LessonModal.tsx       # Lesson preview modal
│   ├── Pagination.tsx        # Pagination component
│   ├── SaveCourseModal.tsx  # Save course modal
│   └── Toast.tsx             # Toast notification component
├── data/
│   └── lessons.json          # Dummy lesson data
├── pages/
│   ├── api/
│   │   ├── lessons.ts        # API endpoint for fetching lessons
│   │   └── login.ts          # Login API endpoint
│   ├── courses/
│   │   └── [id].tsx          # Course details page
│   ├── _app.tsx              # App wrapper with auth protection
│   ├── courses.tsx           # My Courses page
│   ├── index.tsx             # Lesson catalog page
│   └── login.tsx             # Login page
├── styles/
│   └── globals.css           # Global styles with Tailwind
├── types/
│   ├── course.ts             # Course type definitions
│   └── lesson.ts             # Lesson type definitions
├── utils/
│   └── courseStorage.ts      # Course storage utilities
└── README.md
```

## Features

### Backend
- ✅ RESTful API endpoint (`/api/lessons`) to list all lessons
- ✅ Login API endpoint (`/api/login`) with credential validation
- ✅ Each lesson includes: id, title, description, duration, video URL, tags
- ✅ Error handling for API requests

### Frontend
- ✅ Login page with API-based authentication (student@example.com / password)
- ✅ Lesson catalog page with:
  - Grid layout displaying all lessons
  - Search functionality (filter by title)
  - Tag-based filtering
  - Checkbox selection for lessons
  - Visual feedback for selected lessons
  - Selected lessons counter
  - Pagination with customizable items per page
  - Lesson preview modal
- ✅ Course Management:
  - Save selected lessons as custom courses
  - View all saved courses
  - Course details page with lesson list
  - Delete courses functionality
- ✅ Toast notifications for user feedback
- ✅ Protected routes (redirects to login if not authenticated)
- ✅ Logout functionality

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Superstar-IT/video-lesson-platform.git
cd video-lesson-platform
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

### Usage

1. **Login**: 
   - Navigate to `/login` (or you'll be redirected automatically)
   - Enter credentials: `student@example.com` / `password`
   - Click "Login"

2. **Browse Lessons**:
   - View all available lessons in a grid layout
   - Use the search bar to filter by title
   - Select tags to filter by multiple tags
   - Click checkboxes to select lessons for your custom course
   - Use "Select All" / "Deselect All" for quick selection
   - Adjust items per page (6, 9, 12, 18, or 24)
   - Navigate through pages using pagination controls
   - Click on any lesson card to view details in a modal

3. **Save Course**:
   - Select multiple lessons using checkboxes
   - Click "Save as Course" button
   - Enter course name and optional description
   - Course is saved and can be viewed in "My Courses"

4. **My Courses**:
   - Click "My Courses" in the header
   - View all saved courses
   - Click on a course to see all lessons
   - Delete courses you no longer need

5. **Logout**:
   - Click the "Logout" button in the header

## API Endpoints

### GET `/api/lessons`
Returns a list of all available lessons.

**Response:**
```json
[
  {
    "id": 1,
    "title": "Introduction to React",
    "description": "Learn the fundamentals...",
    "duration": 45,
    "videoUrl": "https://placeholder-video.com/react-intro.mp4",
    "tags": ["react", "javascript", "frontend", "beginner"]
  },
  ...
]
```

### POST `/api/login`
Authenticates a user with email and password.

**Request Body:**
```json
{
  "email": "student@example.com",
  "password": "password"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "token_..."
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

## Tech Stack Choices

**Next.js**: Chosen for its unified full-stack approach - API routes eliminate the need for a separate backend server, excellent TypeScript support, and production-ready optimizations. The developer experience with hot reload and comprehensive documentation makes it ideal for rapid development.

**TypeScript**: Provides compile-time type safety, reducing runtime errors and improving code maintainability. Enhanced IDE support with autocomplete and refactoring capabilities makes development more efficient.

**Tailwind CSS**: Utility-first CSS framework that enables rapid UI development with consistent design patterns. Reduces CSS bundle size through purging unused styles and provides excellent responsive design utilities.

**JSON File Storage**: Used initially for simplicity and rapid prototyping. No database setup overhead, perfect for MVP development. The structure can easily be migrated to PostgreSQL when needed.

## Future Improvements (Given More Time)

**Backend**: Replace JSON storage with PostgreSQL database using Prisma ORM for type-safe queries. Implement proper JWT-based authentication with password hashing (bcrypt), user registration, and session management. Add server-side pagination, filtering, and sorting. Implement rate limiting, input validation, and API versioning.

**Frontend**: Add loading skeletons and improve animations. Implement global state management (Zustand/Context API) for better state handling. Add drag-and-drop course ordering, course export functionality, and lesson completion tracking. Improve mobile responsiveness and add dark mode support.

**Testing**: Comprehensive test coverage with unit tests (Jest, React Testing Library), integration tests for user flows, and E2E tests using Playwright or Cypress.

**DevOps & Infrastructure**: Set up CI/CD pipeline with automated testing and deployments. Add error tracking (Sentry), analytics, and performance monitoring. Create API documentation (Swagger/OpenAPI) and component documentation (Storybook).

## Development Notes

- Authentication uses API-based login with token storage in localStorage
- All lesson data is stored in `/data/lessons.json`
- Courses are stored in localStorage (can be migrated to database)
- The application uses client-side filtering and pagination (can be moved to API for better performance)
- No database connection is required for current setup
- Tailwind CSS is used for all styling with custom component classes

## License

This project is created for a test task submission.

