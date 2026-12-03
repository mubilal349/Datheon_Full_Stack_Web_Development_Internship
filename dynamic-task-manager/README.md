# TaskFlow — Dynamic Task Manager & Productivity Tracker

A responsive React task-management application built for **Full Stack Web Development Internship – Task 2**. It supports complete task CRUD operations and stores data in the browser's `localStorage`, so tasks remain available after refreshing the page.

## 1. Project objective

Build a practical productivity tool where users can create, view, update, delete, categorize, complete, search, and filter tasks without requiring a backend server.

## 2. Requirements mapping

| Internship requirement | Implementation |
|---|---|
| Create tasks | Add Task modal with title, description, category, due date |
| Read tasks | Task list and productivity overview |
| Update tasks | Edit action opens a pre-filled form |
| Delete tasks | Delete action with confirmation |
| Categories | Work, Personal, Study |
| Due dates | Date input and overdue indicator |
| Completion | Toggle task between active and completed |
| Status filters | All tasks, Active, Completed |
| Local persistence | `src/utils/storage.js` reads/writes LocalStorage |
| Quick search | Searches task title and description |
| Drag and drop | Reorder tasks within the task list |
| Responsive UI | Desktop, tablet, and mobile layouts |
| Completion animation | CSS entry transitions and visual completion state |

## 3. Technology stack

- React 18
- JavaScript ES6+
- Vite
- HTML5
- CSS3
- Browser LocalStorage API
- Lucide React icons

There is no backend, database server, authentication service, or paid API dependency. Google Fonts are loaded by CSS when an internet connection is available; the application itself does not depend on them.

## 4. Folder structure

```text
dynamic-task-manager/
├── public/
├── src/
│   ├── components/
│   │   ├── Stats.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskFilters.jsx
│   │   └── TaskForm.jsx
│   ├── utils/
│   │   ├── storage.js
│   │   └── taskHelpers.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 5. Application design

### Layout plan

1. **Top navigation:** TaskFlow brand and local-save status.
2. **Welcome section:** Current date, heading, short productivity message, and Add Task button.
3. **Statistics:** Total tasks, active tasks, completed tasks, and completion rate.
4. **Task workspace:** Status tabs, search input, category filter, and task cards.
5. **Task form:** A modal for creating and editing tasks.
6. **Empty state:** Helpful message when no tasks match the current filters.

### Visual design

- Light neutral background with white content surfaces.
- Blue primary action color and subtle shadows.
- Green completion state.
- Category-specific colors for Work, Personal, and Study.
- Responsive grids and mobile-friendly controls.
- Clear spacing, typography, and accessible button labels.

## 6. Task data model

Each task is stored as a JavaScript object:

```js
{
  id: "unique-task-id",
  title: "Complete internship task",
  description: "Build a task manager using React",
  category: "Study",
  dueDate: "2026-12-10",
  completed: false,
  createdAt: "2026-12-03T08:00:00.000Z",
  order: 123456789
}
```

`updatedAt` and `completedAt` are added when relevant. The `id` is used to identify a task for update, completion, and deletion.

## 7. Installation and setup

### Prerequisites

- Node.js 18 or later
- npm
- Visual Studio Code (recommended)

### Step 1 — Open the project

```bash
cd dynamic-task-manager
```

### Step 2 — Install dependencies

```bash
npm install
```

### Step 3 — Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://localhost:5173
```

### Step 4 — Create a production build

```bash
npm run build
```

### Step 5 — Preview the production build

```bash
npm run preview
```

## 8. Implementation plan

### Phase 1 — Project setup
- Initialize a Vite React project.
- Create component and utility folders.
- Configure the entry point and global stylesheet.

### Phase 2 — Data and persistence
- Define the task object structure.
- Implement `loadTasks()` and `saveTasks()`.
- Initialize React state from LocalStorage.
- Persist state whenever the task collection changes.

### Phase 3 — CRUD functionality
- Create tasks through a controlled form.
- Render tasks from React state.
- Edit tasks using their unique IDs.
- Delete tasks after confirmation.
- Toggle completion state.

### Phase 4 — Productivity features
- Add status and category filters.
- Add title/description search.
- Calculate dashboard statistics.
- Show overdue due dates.
- Implement drag-and-drop ordering.

### Phase 5 — UI and quality
- Build reusable components.
- Add responsive CSS.
- Add empty states and form validation.
- Test persistence and all CRUD operations.
- Generate and verify a production build.

## 9. LocalStorage implementation

The application uses this key:

```text
taskflow.tasks.v1
```

- `loadTasks()` reads and parses the stored JSON.
- `saveTasks(tasks)` serializes and writes the task array.
- React `useEffect` saves changes automatically.
- A refresh restores the previously saved tasks.

Data is stored in the current browser and device. Clearing browser site data or using a different browser/device can remove or make the data unavailable. This is local persistence, not cloud synchronization.

## 10. Manual testing checklist

- [ ] Create a task with all fields.
- [ ] Create a task with only a title.
- [ ] Confirm an empty title is rejected.
- [ ] Edit a task and verify the updated values.
- [ ] Delete a task and verify the confirmation.
- [ ] Mark a task complete and active again.
- [ ] Filter All, Active, and Completed.
- [ ] Filter by Work, Personal, and Study.
- [ ] Search by title and description.
- [ ] Verify overdue date indication.
- [ ] Reorder tasks using drag and drop.
- [ ] Refresh the browser and verify tasks remain.
- [ ] Test the interface at mobile and desktop widths.
- [ ] Run `npm run build` and confirm it succeeds.

## 11. Important implementation notes

- React state is the source of truth for the visible task list.
- LocalStorage is used only for persistence; it is not a replacement for a backend database.
- Task operations use unique IDs rather than array positions.
- Search and filters are derived from the original task array; they do not delete or modify hidden tasks.
- The browser's `crypto.randomUUID()` is used where available, with a fallback ID generator.
- Drag-and-drop uses the browser's native HTML drag-and-drop events.

## 12. Future improvements

These are optional enhancements beyond the core internship requirements:

- Dark mode
- Task priority (Low, Medium, High)
- Calendar view
- Export and import tasks as JSON
- Productivity charts
- Notifications for upcoming due dates
- Backend API and database integration
- User authentication and cloud synchronization

## 13. Git workflow

Suggested initial commit:

```bash
git init
git add .
git commit -m "feat: build responsive task manager with CRUD and local storage"
```

Suggested follow-up commits:

```bash
git commit -m "feat: add task search and category filters"
git commit -m "feat: add productivity statistics and due date indicators"
git commit -m "feat: support drag and drop task ordering"
git commit -m "style: improve responsive task manager layout"
```

## 14. Project outcome

A responsive, client-side productivity application with complete task CRUD functionality, category and status filtering, search, due dates, completion tracking, drag-and-drop ordering, dashboard statistics, and automatic LocalStorage persistence.
