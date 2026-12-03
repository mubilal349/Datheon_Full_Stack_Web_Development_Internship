import { useMemo, useState } from "react";

import { Plus, Sparkles, LogOut } from "lucide-react";

import Header from "./components/layout/Header";
import DashboardLayout from "./components/layout/DashboardLayout";

import StatsOverview from "./components/dashboard/StatsOverview";

import TaskFilters from "./components/tasks/TaskFilters";
import TaskList from "./components/tasks/TaskList";
import TaskForm from "./components/tasks/TaskForm";

import AdminDashboard from "./components/admin/AdminDashboard";

import Login from "./components/auth/Login";
import Register from "./components/auth/Register";

import { AuthProvider, useAuth } from "./Context/AuthContext";

import useTasks from "./hooks/useTasks";
import useTheme from "./hooks/useTheme";

import { filterTasks } from "./utils/taskHelpers";
import { getTodayLabel } from "./utils/dateUtils";
import { generateTaskPDF } from "./utils/generateTaskPDF";

import BackToTop from "./components/BackToTop";

import ProtectedRoute from "./components/auth/ProtectedRoute";

// =====================================
// USER DASHBOARD
// =====================================

function UserDashboard({ user, theme, toggleTheme, onLogout }) {
  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    submitTask,
    reorderTasks,
    addAttachment,
    removeAttachment,
  } = useTasks(user.id);

  // Filter states
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Drag and drop states
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);

  const visibleTasks = useMemo(() => {
    return filterTasks(tasks, {
      status,
      category,
      search,
    });
  }, [tasks, status, category, search]);

  function handleCreate() {
    setEditingTask(null);
    setIsFormOpen(true);
  }

  function handleCloseForm() {
    setIsFormOpen(false);
    setEditingTask(null);
  }

  function handleFormSubmit(values) {
    let savedTask;

    if (editingTask) {
      savedTask = updateTask(editingTask.id, values);
    } else {
      savedTask = addTask(values);
    }

    if (!savedTask) {
      window.alert("Unable to save task. Please try again.");
      return;
    }

    generateTaskPDF(savedTask);
    handleCloseForm();
  }

  function handleEdit(task) {
    setEditingTask(task);
    setIsFormOpen(true);
  }

  function handleDelete(task) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.title}"?`,
    );

    if (confirmed) {
      const deleted = deleteTask(task.id);

      if (!deleted) {
        window.alert("Unable to delete this task.");
      }
    }
  }

  // DRAG START
  function handleDragStart(event, taskId) {
    setDraggedId(taskId);
    setDragOverId(null);

    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", taskId);

    event.currentTarget.classList.add("is-dragging");
  }

  // DRAG OVER
  function handleDragOver(event, targetId) {
    event.preventDefault();

    event.dataTransfer.dropEffect = "move";

    if (draggedId && draggedId !== targetId) {
      setDragOverId(targetId);
    }
  }

  // DRAG LEAVE
  function handleDragLeave(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setDragOverId(null);
    }
  }

  // DROP TASK
  function handleDrop(event, targetId) {
    event.preventDefault();
    event.stopPropagation();

    const sourceId = event.dataTransfer.getData("text/plain") || draggedId;

    if (sourceId && targetId && sourceId !== targetId) {
      const isFiltered =
        status !== "all" || category !== "all" || search.trim() !== "";

      if (!isFiltered) {
        reorderTasks(sourceId, targetId);
      }
    }

    setDraggedId(null);
    setDragOverId(null);
  }

  // DRAG END
  function handleDragEnd(event) {
    event.currentTarget.classList.remove("is-dragging");

    setDraggedId(null);
    setDragOverId(null);
  }

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <DashboardLayout>
        {/* Welcome Section */}
        <section className="welcome-section">
          <div>
            <p className="eyebrow">{getTodayLabel().toUpperCase()}</p>

            <h1>Good day, {user.name.split(" ")[0]}. Let's get things done.</h1>

            <p className="welcome-description">
              A little progress each day adds up to big results.
            </p>
          </div>

          <div className="dashboard-header-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onLogout}
            >
              <LogOut size={17} />
              Logout
            </button>

            <button
              type="button"
              className="primary-button add-task-button"
              onClick={handleCreate}
            >
              <Plus size={18} />
              Add New Task
            </button>
          </div>
        </section>

        {/* Productivity Statistics */}
        <StatsOverview tasks={tasks} />

        {/* Tasks Section */}
        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <div className="section-title">
                <h2>Your Tasks</h2>
                <span className="task-count">{visibleTasks.length}</span>
              </div>

              <p>Organize your day, one task at a time.</p>
            </div>

            <span className="focus-badge">
              <Sparkles size={15} />
              Stay Focused
            </span>
          </div>

          {/* Filters */}
          <TaskFilters
            status={status}
            onStatusChange={setStatus}
            category={category}
            onCategoryChange={setCategory}
            search={search}
            onSearchChange={setSearch}
          />

          {/* Task List */}
          <TaskList
            tasks={visibleTasks}
            hasTasks={tasks.length > 0}
            onCreate={handleCreate}
            onResubmit={submitTask}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onDragEnd={handleDragEnd}
            draggedId={draggedId}
            dragOverId={dragOverId}
            dragDisabled={
              status !== "all" || category !== "all" || search.trim() !== ""
            }
          />
        </section>

        {/* Footer */}
        <footer className="app-footer">
          TaskFlow Productivity Tracker
          <span>·</span>
          Built with React.js
        </footer>
      </DashboardLayout>

      <BackToTop />

      {/* Create / Edit Modal */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        editingTask={editingTask}
        addAttachment={addAttachment}
        removeAttachment={removeAttachment}
      />
    </>
  );
}

// =====================================
// AUTHENTICATION AND APPLICATION ROUTING
// =====================================

function AppContent() {
  const { user, isAdmin, logout } = useAuth();

  // One shared theme state for the complete application.
  const { theme, toggleTheme } = useTheme();

  const [authPage, setAuthPage] = useState("login");

  function handleLogout() {
    logout();
    setAuthPage("login");
  }

  // Show Login or Register when logged out.
  if (!user) {
    if (authPage === "register") {
      return (
        <Register
          onLogin={() => setAuthPage("login")}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      );
    }

    return (
      <Login
        onRegister={() => setAuthPage("register")}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  // Admin gets a separate dashboard.
  if (isAdmin) {
    return (
      <ProtectedRoute allowedRoles={["admin"]} fallback={<p>Access denied.</p>}>
        <AdminDashboard
          user={user}
          theme={theme}
          onToggleTheme={toggleTheme}
          onLogout={handleLogout}
        />
      </ProtectedRoute>
    );
  }

  // Normal registered user gets their own dashboard.
  return (
    <ProtectedRoute allowedRoles={["user"]} fallback={<p>Access denied.</p>}>
      <UserDashboard
        user={user}
        theme={theme}
        toggleTheme={toggleTheme}
        onLogout={handleLogout}
      />
    </ProtectedRoute>
  );
}

// =====================================
// MAIN APP
// =====================================

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
