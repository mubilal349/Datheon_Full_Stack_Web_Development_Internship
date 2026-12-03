import { useMemo, useState } from "react";

import { Plus, Sparkles } from "lucide-react";

import Header from "./components/layout/Header";
import DashboardLayout from "./components/layout/DashboardLayout";

import StatsOverview from "./components/dashboard/StatsOverview";

import TaskFilters from "./components/tasks/TaskFilters";
import TaskList from "./components/tasks/TaskList";
import TaskForm from "./components/tasks/TaskForm";

import useTasks from "./hooks/useTasks";
import useTheme from "./hooks/useTheme";

import { filterTasks } from "./utils/taskHelpers";
import { getTodayLabel } from "./utils/dateUtils";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { tasks, addTask, updateTask, deleteTask, toggleTask, reorderTasks } =
    useTasks();

  // Filter states
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Drag and drop state
  const [draggedId, setDraggedId] = useState(null);

  // Filter visible tasks
  const visibleTasks = useMemo(() => {
    return filterTasks(tasks, {
      status,
      category,
      search,
    });
  }, [tasks, status, category, search]);

  // Open create form
  function handleCreate() {
    setEditingTask(null);
    setIsFormOpen(true);
  }

  // Close form
  function handleCloseForm() {
    setIsFormOpen(false);
    setEditingTask(null);
  }

  // Submit create/update form
  function handleFormSubmit(values) {
    if (editingTask) {
      updateTask(editingTask.id, values);
    } else {
      addTask(values);
    }

    handleCloseForm();
  }

  // Edit task
  function handleEdit(task) {
    setEditingTask(task);
    setIsFormOpen(true);
  }

  // Delete task
  function handleDelete(task) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.title}"?`,
    );

    if (confirmed) {
      deleteTask(task.id);
    }
  }

  // Drag and drop
  function handleDragStart(event, id) {
    setDraggedId(id);

    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", id);
  }

  function handleDrop(event, targetId) {
    event.preventDefault();

    const sourceId = draggedId || event.dataTransfer.getData("text/plain");

    reorderTasks(sourceId, targetId);
    setDraggedId(null);
  }

  function handleDragEnd() {
    setDraggedId(null);
  }

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <DashboardLayout>
        {/* Welcome Section */}
        <section className="welcome-section">
          <div>
            <p className="eyebrow">{getTodayLabel().toUpperCase()}</p>

            <h1>Good day. Let's get things done.</h1>

            <p className="welcome-description">
              A little progress each day adds up to big results.
            </p>
          </div>

          <button
            type="button"
            className="primary-button add-task-button"
            onClick={handleCreate}
          >
            <Plus size={18} />
            Add New Task
          </button>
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

          {/* Search and filters */}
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
            onToggle={toggleTask}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onDragStart={handleDragStart}
            onDragOver={(event) => event.preventDefault()}
            onDrop={handleDrop}
          />

          {/* Reset drag state */}
          <div className="drag-reset" onDragEnd={handleDragEnd} />
        </section>

        <footer className="app-footer">
          TaskFlow Productivity Tracker
          <span>·</span>
          Built with React.js
        </footer>
      </DashboardLayout>

      {/* Create/Edit Modal */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        editingTask={editingTask}
      />
    </>
  );
}
