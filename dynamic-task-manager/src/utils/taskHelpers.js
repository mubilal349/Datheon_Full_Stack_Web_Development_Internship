export const CATEGORIES = ["Work", "Personal", "Study"];

export function createTask({ title, description, category, dueDate }) {
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    title: title.trim(),
    description: description.trim(),
    category,
    dueDate,
    completed: false,
    createdAt: new Date().toISOString(),
    order: -Date.now(),
  };
}

export function isOverdue(task) {
  if (!task.dueDate || task.completed) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(`${task.dueDate}T00:00:00`);
  return due < today;
}

export function formatDueDate(value) {
  if (!value) return "No due date";
  return new Intl.DateTimeFormat(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
}
