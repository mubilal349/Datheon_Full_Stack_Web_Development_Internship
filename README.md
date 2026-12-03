
# TaskFlow – Dynamic Task Manager & Productivity Tracker

A modern, responsive task management and productivity tracking application developed using React.js and JavaScript ES6+.

This project is developed as part of the Full Stack Web Development Internship.

## 1. Project Overview

TaskFlow is a browser-based productivity application that helps users organize daily activities, manage tasks, monitor progress, and improve productivity.

The application supports complete CRUD operations (Create, Read, Update, Delete), task categorization, due dates, completion tracking, search, and filtering.

Task information is automatically stored in browser LocalStorage, allowing users to retain their tasks after refreshing the page.

## 2. Project Objectives

- Develop a responsive task management application.
- Implement complete CRUD functionality.
- Practice React components and Hooks.
- Understand JavaScript ES6+ concepts.
- Implement browser LocalStorage persistence.
- Develop reusable and maintainable components.
- Create an intuitive user interface.
- Improve frontend development skills.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript ES6+ | Application logic |
| Vite | Development environment |
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| React Hooks | State management |
| LocalStorage API | Data persistence |
| Lucide React | Icons |

## 4. Project Folder Structure

```text
taskflow/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   └── DashboardLayout.jsx
│   │   ├── dashboard/
│   │   │   ├── StatsCard.jsx
│   │   │   └── StatsOverview.jsx
│   │   └── tasks/
│   │       ├── TaskCard.jsx
│   │       ├── TaskForm.jsx
│   │       ├── TaskList.jsx
│   │       ├── TaskFilters.jsx
│   │       └── EmptyState.jsx
│   ├── hooks/
│   │   └── useTasks.js
│   ├── utils/
│   │   ├── storage.js
│   │   ├── taskHelpers.js
│   │   └── dateUtils.js
│   ├── constants/
│   │   └── taskConstants.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 5. Core Features

### Task Management
- Create new tasks.
- View all existing tasks.
- Update task information.
- Delete tasks with confirmation.
- Mark tasks as completed or active.

### Task Categorization
- Work
- Personal
- Study

### Due Date Management
- Assign task due dates.
- Display due dates.
- Identify overdue tasks.

### Task Filtering
- All tasks.
- Active tasks.
- Completed tasks.
- Category-based filtering.

### Search Functionality
Search tasks using their titles and descriptions.

### LocalStorage Persistence
- Automatically save task information.
- Retrieve previously saved tasks.
- Maintain data after browser refresh.

### Productivity Dashboard
- Total tasks.
- Active tasks.
- Completed tasks.
- Completion percentage.

### Additional Features
- Drag-and-drop task ordering.
- Responsive user interface.
- Completion animations.
- Form validation.
- Reusable React components.

## 6. UI/UX Design Planning

The application uses a clean dashboard interface.

### Design Sections

1. Header: Application branding and storage indicator.
2. Welcome Section: Date, introduction, and create-task button.
3. Statistics Dashboard: Productivity overview.
4. Task Management Section: Search, category selector, and status filters.
5. Task List: Individual task cards with actions.
6. Task Form: Create and edit tasks.
7. Empty State: Helpful messages when no tasks exist.

### Design Guidelines

- Modern and minimal dashboard design.
- Blue primary color.
- White content cards.
- Light background.
- Consistent spacing and typography.
- Responsive layouts.
- Accessible buttons and form controls.

## 7. Application Architecture

The application follows a component-based architecture.

### Components

Reusable UI components are located inside `src/components/`.

### Custom Hooks

The `useTasks.js` hook manages task state and CRUD operations.

### Utilities

Utility functions handle:
- LocalStorage operations.
- Task creation.
- Task filtering.
- Date formatting.
- Overdue detection.
- Productivity calculations.

### Constants

The `taskConstants.js` file centralizes categories, default form values, and storage configuration.

## 8. Implementation Planning

### Phase 1 – Project Setup
- Initialize React using Vite.
- Install dependencies.
- Configure project structure.

### Phase 2 – UI Development
- Develop dashboard layout.
- Create reusable components.
- Implement responsive styling.

### Phase 3 – CRUD Implementation
- Create tasks.
- Display tasks dynamically.
- Update task information.
- Delete tasks.
- Implement completion functionality.

### Phase 4 – LocalStorage Integration
- Implement storage utilities.
- Load saved tasks.
- Automatically persist task updates.
- Handle invalid stored data.

### Phase 5 – Productivity Features
- Add categories.
- Implement due dates.
- Develop search.
- Add status filters.
- Calculate productivity statistics.

### Phase 6 – Advanced Features
- Implement drag-and-drop ordering.
- Add completion animations.
- Improve accessibility and user experience.

### Phase 7 – Testing
- Test all CRUD operations.
- Verify LocalStorage persistence.
- Test responsive layouts.
- Resolve errors.
- Generate production build.

## 9. Task Data Structure

Each task is represented by a JavaScript object.

```javascript
{
  id: "unique-task-id",
  title: "Complete internship project",
  description: "Develop a React task manager",
  category: "Study",
  dueDate: "2026-12-10",
  completed: false,
  createdAt: "2026-12-03T08:00:00.000Z",
  updatedAt: null,
  completedAt: null,
  order: 123456789
}
```

## 10. Installation and Setup

### Prerequisites

- Node.js 18 or later.
- npm.
- Visual Studio Code.

### Step 1 – Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2 – Navigate to Project

```bash
cd taskflow
```

### Step 3 – Install Dependencies

```bash
npm install
```

### Step 4 – Start Development Server

```bash
npm run dev
```

Open:

http://localhost:5173

### Step 5 – Production Build

```bash
npm run build
```

### Step 6 – Preview Production Build

```bash
npm run preview
```

## 11. LocalStorage Implementation

Storage key:

```text
taskflow.tasks.v1
```

The application uses:

- `localStorage.getItem()` to retrieve saved tasks.
- `localStorage.setItem()` to save tasks.
- `JSON.parse()` to convert stored JSON into JavaScript objects.
- `JSON.stringify()` to serialize task data.

Task information is stored locally in the browser. It is not synchronized between devices.

## 12. Testing Checklist

- [ ] Create a new task.
- [ ] Display all tasks.
- [ ] Edit an existing task.
- [ ] Delete a task.
- [ ] Mark a task completed.
- [ ] Reactivate a completed task.
- [ ] Categorize tasks.
- [ ] Set due dates.
- [ ] Search tasks.
- [ ] Filter by status.
- [ ] Filter by category.
- [ ] Verify overdue indicators.
- [ ] Verify productivity statistics.
- [ ] Reorder tasks.
- [ ] Refresh browser and verify persistence.
- [ ] Test mobile responsiveness.
- [ ] Verify production build.

## 13. Future Improvements

- Dark and light themes.
- Task priority management.
- Calendar-based task management.
- Export and import tasks.
- Productivity charts.
- Browser notifications.
- Backend API integration.
- Database integration.
- User authentication.

## 14. Git Workflow

Initialize the Git repository:

```bash
git init
git add .
git commit -m "feat: initialize TaskFlow React application"
```

Suggested commits:

```bash
git commit -m "feat: implement task CRUD operations"
git commit -m "feat: integrate browser local storage"
git commit -m "feat: add task search and filters"
git commit -m "feat: implement productivity dashboard"
git commit -m "feat: add drag and drop task ordering"
git commit -m "style: improve responsive dashboard UI"
docs: add project documentation
```

## 15. Learning Outcomes

Through this project, I aim to gain practical experience in:

- React.js application development.
- JavaScript ES6+ programming.
- Component-based architecture.
- React Hooks.
- State management.
- Props and event handling.
- Array methods.
- Browser LocalStorage API.
- CRUD application development.
- Responsive web development.
- Debugging and code organization.

## 16. Project Deliverables

- Responsive React web application.
- Complete task CRUD functionality.
- LocalStorage persistence.
- Task search and filtering.
- Task categorization.
- Due date management.
- Productivity statistics.
- Reusable React components.
- Complete source code.
- Project documentation.

---

**Project:** TaskFlow – Dynamic Task Manager & Productivity Tracker

**Program:** Full Stack Web Development Internship

**Technology:** React.js, JavaScript, HTML5, CSS3, LocalStorage

**Project Type:** Frontend Web Application
