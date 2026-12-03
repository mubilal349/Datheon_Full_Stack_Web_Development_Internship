import { formatDate, isOverdue } from "./dateUtils";

export const CATEGORIES = ["Work", "Personal", "Study"];

// Re-export date utility for existing components
export { isOverdue };

// Keep the existing TaskCard import working
export function formatDueDate(dateString) {
  return formatDate(dateString);
}

// Create a new task
export function createTask(values) {
  return {
    id: crypto.randomUUID(),

    title: values.title.trim(),

    description: (values.description || "").trim(),

    category: values.category || "Work",

    dueDate: values.dueDate || "",

    completed: false,

    createdAt: new Date().toISOString(),

    updatedAt: null,

    completedAt: null,

    order: Date.now(),
  };
}

// Filter and sort tasks
export function filterTasks(
  tasks,
  { status = "all", category = "all", search = "" } = {},
) {
  const query = search.trim().toLowerCase();

  return [...tasks]
    .filter((task) => {
      // Status filtering
      if (status === "active" && task.completed) {
        return false;
      }

      if (status === "completed" && !task.completed) {
        return false;
      }

      // Category filtering
      if (category !== "all" && task.category !== category) {
        return false;
      }

      // Search filtering
      if (query) {
        const searchableText =
          `${task.title} ${task.description || ""}`.toLowerCase();

        if (!searchableText.includes(query)) {
          return false;
        }
      }

      return true;
    })
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

// Calculate productivity statistics
export function calculateStatistics(tasks) {
  const total = tasks.length;

  const completed = tasks.filter((task) => task.completed).length;

  const active = total - completed;

  const overdue = tasks.filter((task) => isOverdue(task)).length;

  const completionRate = total ? Math.round((completed / total) * 100) : 0;

  return {
    total,
    active,
    completed,
    overdue,
    completionRate,
  };
}
