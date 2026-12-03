# TaskFlow – User Dashboard

<img width="940" height="438" alt="image" src="https://github.com/user-attachments/assets/7ace279f-6ea7-4079-ae4f-274e9b0e8e38" />

# TaskFlow – Admin Dashboard

<img width="941" height="408" alt="image" src="https://github.com/user-attachments/assets/09fab848-99b2-40b6-9d39-e3c295318d76" />




# TaskFlow – Dynamic Task Manager & Productivity Tracker

A modern, responsive task management and productivity tracking application built with **React.js**. TaskFlow helps users organize daily tasks, track progress, manage attachments, and monitor productivity. It also includes a separate administrator dashboard for reviewing, approving, and rejecting user task submissions.

---

## Overview

TaskFlow is designed to make personal task management and administrative task monitoring easier through a clean and user-friendly interface.

The application provides two separate experiences:

- **User Dashboard:** Users can create, organize, update, delete, and submit their tasks for administrator review.
- **Admin Dashboard:** Administrators can monitor registered users, review task submissions, approve or reject tasks, and provide feedback.

The application includes persistent browser storage, PDF task export, file attachments, drag-and-drop task organization, search and filtering, and dark/light theme support.

---

## Key Features

### 1. User Authentication

- User registration with name, email, and password.
- Login using registered credentials.
- Password hashing using PBKDF2 and SHA-256 for registered accounts.
- Persistent login sessions using LocalStorage.
- Logout functionality.
- Role-based dashboard rendering.
- Public registration is restricted to normal user accounts.

### 2. User Dashboard

Users get their own productivity dashboard with:

- Personalized welcome section.
- Productivity statistics.
- Task overview.
- Task search functionality.
- Category and status filters.
- Task creation and editing.
- Task deletion.
- Due-date management.
- Task completion tracking.
- Drag-and-drop task organization.
- File attachment management.
- PDF export.

### 3. Task Management

Users can manage tasks with the following information:

| Field | Description |
|---|---|
| Task Title | Name of the task |
| Description | Additional task details |
| Category | Work, Personal, or Study |
| Due Date | Task deadline |
| Status | Current task workflow status |
| Attachments | Files associated with a task |
| Created Date | Task creation timestamp |
| Updated Date | Latest task modification timestamp |

**Task categories:**
- Work
- Personal
- Study

**Task statuses:**
- In Progress
- Under Review
- Approved
- Rejected

### 4. Task Submission and Approval Workflow

TaskFlow includes a task review workflow between normal users and the administrator.

The workflow is:

1. A user creates a task.
2. The user completes the task and submits it for review.
3. The task status changes to Under Review.
4. The administrator reviews the submitted task.
5. The administrator approves or rejects the submission.
6. When rejected, the administrator provides feedback.
7. The user can edit the rejected task and submit it again.

Only the administrator can approve a submitted task.

### 5. Admin Dashboard

The application provides a separate administrative interface.

**Admin Dashboard Overview**
- Total registered users.
- Total tasks.
- Pending task submissions.
- Approved tasks.
- Task activity over the last seven days.
- Task status distribution.
- Recent task activity.
- Pending submission overview.

**Task Submissions**
- View tasks submitted by all registered users.
- Search tasks by title or user information.
- Filter tasks by status.
- View task descriptions and attachments.
- Approve submitted tasks.
- Reject submitted tasks.
- Provide rejection feedback.

**User Management**
- View registered users.
- View user email addresses.
- View account creation dates.
- Monitor total tasks per user.
- Monitor pending, approved, and rejected tasks.

### 6. File Attachments

- Attach files to tasks.
- View and open uploaded attachments.
- Remove attachments before submission.
- Attachment size limit of 3 MB per user's task collection.

### 7. PDF Export

- Export individual tasks as PDF documents.
- Generate a PDF after successfully creating or editing a task.
- Keep task information available in a downloadable document.

### 8. Search, Filtering, and Drag-and-Drop

- Search tasks by their details.
- Filter tasks by category.
- Filter active and completed tasks.
- Organize tasks using drag-and-drop.
- Disable reordering while filters or search are active.

### 9. Dark and Light Theme

- Light mode.
- Dark mode.
- Theme preference saved in LocalStorage.
- Shared theme preference across authentication and dashboard screens.

### 10. Responsive Design

- Desktop-friendly dashboard layouts.
- Responsive admin sidebar.
- Mobile navigation.
- Adaptive task cards.
- Responsive login and registration pages.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend library and component architecture |
| JavaScript (ES6+) | Application logic |
| Vite | Development server and build tool |
| HTML5 | Application structure |
| CSS3 | Styling and responsive layouts |
| LocalStorage | Browser-based data persistence |
| Lucide React | Icons |
| Web Crypto API | Password hashing for registered accounts |

---

## Project Structure

```text
dynamic-task-manager/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   │
│   │   ├── admin/
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── admin.css
│   │   │
│   │   ├── auth/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── auth.css
│   │   │
│   │   ├── dashboard/
│   │   │   └── StatsOverview.jsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   └── DashboardLayout.jsx
│   │   │
│   │   ├── tasks/
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskList.jsx
│   │   │   ├── TaskFilters.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   └── EmptyState.jsx
│   │   │
│   │   └── BackToTop.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── constants/
│   │   └── taskConstants.js
│   │
│   ├── hooks/
│   │   ├── useTasks.js
│   │   └── useTheme.js
│   │
│   ├── utils/
│   │   ├── authStorage.js
│   │   ├── storage.js
│   │   ├── taskHelpers.js
│   │   ├── dateUtils.js
│   │   ├── fileStorage.js
│   │   └── generateTaskPDF.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

*The structure above represents the intended organization of the application. Keep any additional files already present in your project.*

---

## Installation and Setup

Follow these steps to run TaskFlow locally.

### Prerequisites

Install:

- Node.js
- npm
- Visual Studio Code (recommended)
- A modern web browser

### Step 1: Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

Replace `YOUR_REPOSITORY_URL` with your actual GitHub repository URL.

### Step 2: Navigate to the Project

```bash
cd dynamic-task-manager
```

### Step 3: Install Dependencies

```bash
npm install
```

Make sure Lucide React is installed:

```bash
npm install lucide-react
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open the Application

Vite will display a local development URL, typically:

```text
http://localhost:5173
```

Open the displayed URL in your browser.

---

## Admin Login Credentials

TaskFlow includes a predefined administrator account for demonstration and testing.

| Field | Credentials |
|---|---|
| Email | admin@taskflow.com |
| Password | Admin@123 |
| Role | Administrator |

The administrator uses the same login page as normal users. The application displays the appropriate dashboard according to the account role.

**Note:** These are demonstration credentials. Change the authentication implementation before deploying the application for real users.

---

## How to Use TaskFlow

### Normal User Workflow

1. Open the application.
2. Select Create Account.
3. Register using your name, email, and password.
4. Log in to access your personal dashboard.
5. Create a task and select its category.
6. Add a description, due date, and attachments.
7. Manage your tasks through the available dashboard controls.
8. Submit a completed task for administrator review.
9. Check the approval status.
10. Update and resubmit rejected tasks using administrator feedback.

### Administrator Workflow

1. Open the TaskFlow login page.
2. Enter the predefined admin credentials.
3. Access the separate admin dashboard.
4. Review the dashboard statistics.
5. Open Task Submissions.
6. Review the task details and attachments.
7. Approve or reject pending submissions.
8. Provide feedback when rejecting a task.
9. Open User Management to view registered accounts and task statistics.

---

## LocalStorage and Data Persistence

TaskFlow currently uses browser LocalStorage for data persistence.

The application uses the following storage keys:

| Storage Key | Purpose |
|---|---|
| `taskflow.users.v1` | Registered user accounts |
| `taskflow.session.v1` | Current login session |
| `taskflow.tasks.v1` | User-specific task collections |
| `taskflow-theme` | Theme preference |

Tasks are grouped by user ID so that normal users see their own task collections in the application.

The admin dashboard reads the task collections available in the same browser storage.

Existing task data stored in the original shared task-array format can be migrated by the storage utility. The first normal user loading an unassigned legacy collection may receive those tasks.

---

## Important Security and Deployment Limitations

**This project currently uses frontend-only authentication and browser storage. It is a prototype, not a production-ready multi-user application.**

Important limitations:

1. LocalStorage is specific to the browser and website origin. Data does not automatically synchronize between different devices.
2. Registered account details and session data are stored in browser storage.
3. The predefined admin credentials are included in frontend code and can be discovered.
4. Browser storage and frontend role checks can be manipulated by users.
5. Client-side ProtectedRoute checks do not provide server-side authorization.
6. Multiple browsers do not share a synchronized task database.
7. LocalStorage does not provide reliable concurrent updates between users or devices.

Although registered passwords are hashed using PBKDF2 and SHA-256, this does not make the overall frontend authentication system secure.

### Recommended Production Improvements

For a production-ready application, consider adding:

- Node.js and Express.js backend.
- MongoDB database.
- Server-side authentication.
- Secure password hashing using bcrypt or Argon2.
- JWT or secure server-managed sessions.
- Server-side role-based authorization.
- Protected API endpoints.
- Cloud file storage.
- Real-time task status updates.
- Input validation and rate limiting.

A backend is required to enforce administrator permissions and ensure that users can access only their own data.

---

## Future Enhancements

Potential improvements for future versions include:

- MongoDB integration.
- Real-time task collaboration.
- Email notifications for task approvals and rejections.
- User profile management.
- Password reset functionality.
- Advanced analytics and reports.
- Task priority management.
- Recurring tasks and reminders.
- Calendar integration.
- Cloud-based attachment storage.
- Activity audit logs.
- Pagination for larger task collections.
- Automated testing and deployment.

---

## Development Commands

| Command | Description |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

---

## Git Commands

To contribute changes or upload your project to GitHub:

```bash
git add .
git commit -m "feat: develop TaskFlow task management system"
git push origin main
```

---

## Project Purpose

TaskFlow was developed as a productivity and task management application to demonstrate practical frontend development skills, including:

- React component architecture.
- Reusable components and custom hooks.
- State management using React Hooks.
- Authentication and role-based interface rendering.
- CRUD operations.
- Browser data persistence.
- File attachment handling.
- PDF generation.
- Drag-and-drop interactions.
- Responsive dashboard design.
- Admin task review workflows.

---

## License

No license has been specified for this project yet. Add an appropriate license before distributing or publishing the project for reuse.

---

**Built with React.js and Vite.**

*TaskFlow – Organize your tasks. Track your progress. Get things done.*
