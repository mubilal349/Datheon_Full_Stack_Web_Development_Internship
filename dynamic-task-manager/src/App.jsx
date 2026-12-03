import { useEffect, useMemo, useState } from "react";
import { ClipboardList, Plus, Sparkles } from "lucide-react";
import Stats from "./components/Stats";
import TaskFilters from "./components/TaskFilters";
import TaskCard from "./components/TaskCard";
import TaskForm from "./components/TaskForm";
import { loadTasks, saveTasks } from "./utils/storage";
import { createTask } from "./utils/taskHelpers";

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [draggedId, setDraggedId] = useState(null);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return [...tasks]
      .filter((task) => {
        if (status === "active" && task.completed) return false;
        if (status === "completed" && !task.completed) return false;
        if (category !== "all" && task.category !== category) return false;
        if (normalizedSearch && !`${task.title} ${task.description}`.toLowerCase().includes(normalizedSearch)) return false;
        return true;
      })
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }, [tasks, status, category, search]);

  function handleCreateOrUpdate(values) {
    if (editingTask) {
      setTasks((current) => current.map((task) =>
        task.id === editingTask.id ? { ...task, ...values, updatedAt: new Date().toISOString() } : task
      ));
    } else {
      setTasks((current) => [createTask(values), ...current]);
    }
    closeForm();
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingTask(null);
  }

  function openEdit(task) {
    setEditingTask(task);
    setIsFormOpen(true);
  }

  function deleteTask(id) {
    const task = tasks.find((item) => item.id === id);
    if (task && window.confirm(`Delete "${task.title}"? This action cannot be undone.`)) {
      setTasks((current) => current.filter((item) => item.id !== id));
    }
  }

  function toggleTask(id) {
    setTasks((current) => current.map((task) =>
      task.id === id ? { ...task, completed: !task.completed, completedAt: !task.completed ? new Date().toISOString() : null } : task
    ));
  }

  function handleDrop(event, targetId) {
    event.preventDefault();
    if (!draggedId || draggedId === targetId) return;
    const reordered = [...tasks];
    const from = reordered.findIndex((task) => task.id === draggedId);
    const to = reordered.findIndex((task) => task.id === targetId);
    if (from < 0 || to < 0) return;
    const [moved] = reordered.splice(from, 1);
    reordered.splice(to, 0, moved);
    setTasks(reordered.map((task, index) => ({ ...task, order: index })));
    setDraggedId(null);
  }

  const greeting = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(new Date());

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="TaskFlow home">
          <span className="brand-mark"><ClipboardList size={21} /></span>
          <span>taskflow<span className="brand-dot">.</span></span>
        </a>
        <span className="topbar-note"><span className="status-dot" /> Your tasks are saved on this device</span>
      </header>

      <div className="page-content">
        <section className="welcome-row">
          <div>
            <p className="eyebrow">{greeting.toUpperCase()}</p>
            <h1>Good day. Let's get things done.</h1>
            <p className="welcome-copy">A little progress each day adds up to big results.</p>
          </div>
          <button className="button button-primary create-button" onClick={() => setIsFormOpen(true)}>
            <Plus size={18} /> Add new task
          </button>
        </section>

        <Stats tasks={tasks} />

        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <div className="section-title-line"><h2>Your tasks</h2><span className="task-count">{visibleTasks.length}</span></div>
              <p>Organize your day, one task at a time.</p>
            </div>
            <span className="focus-label"><Sparkles size={15} /> Stay focused</span>
          </div>

          <TaskFilters
            status={status}
            onStatusChange={setStatus}
            category={category}
            onCategoryChange={setCategory}
            search={search}
            onSearchChange={setSearch}
          />

          <div className="task-list">
            {visibleTasks.length ? visibleTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onEdit={openEdit}
                onDelete={deleteTask}
                onDragStart={(event, id) => {
                  setDraggedId(id);
                  event.dataTransfer.effectAllowed = "move";
                }}
                onDragOver={(event) => event.preventDefault()}
                onDrop={handleDrop}
              />
            )) : (
              <div className="empty-state">
                <div className="empty-icon"><ClipboardList size={26} /></div>
                <h3>{tasks.length ? "No matching tasks" : "Your task list is clear"}</h3>
                <p>{tasks.length ? "Try changing your filters or search phrase." : "Create your first task and start building momentum."}</p>
                {!tasks.length && <button className="button button-primary" onClick={() => setIsFormOpen(true)}><Plus size={17} /> Create your first task</button>}
              </div>
            )}
          </div>
        </section>

        <footer className="footer">Made for better days <span>·</span> TaskFlow Productivity Tracker</footer>
      </div>

      <TaskForm
        isOpen={isFormOpen}
        onClose={closeForm}
        onSubmit={handleCreateOrUpdate}
        editingTask={editingTask}
      />
    </main>
  );
}
