import { STORAGE_KEY } from "../constants/taskConstants";

function isValidTask(task) {
  return task && typeof task.id === "string" && typeof task.title === "string";
}

function readTaskStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return {};

    const parsed = JSON.parse(stored);

    // Migrate the original shared task array.
    if (Array.isArray(parsed)) {
      const migrated = {
        "default-user": parsed.filter(isValidTask).map((task) => ({
          ...task,
          userId: task.userId || "default-user",
        })),
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    }

    if (parsed && typeof parsed === "object") {
      return parsed;
    }

    return {};
  } catch (error) {
    console.error("Error reading task storage:", error);
    return {};
  }
}

// Load tasks belonging to one user
export function loadTasks(userId = "default-user") {
  const allTasks = readTaskStorage();

  // Let the first normal user claim tasks from the old shared storage.
  if (
    userId !== "default-user" &&
    userId !== "admin-001" &&
    !Array.isArray(allTasks[userId]) &&
    Array.isArray(allTasks["default-user"])
  ) {
    allTasks[userId] = allTasks["default-user"].map((task) => ({
      ...task,
      userId,
    }));

    delete allTasks["default-user"];

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allTasks));
    } catch (error) {
      console.error("Unable to migrate existing tasks:", error);
    }
  }

  return Array.isArray(allTasks[userId])
    ? allTasks[userId].filter(isValidTask).map((task) => ({ ...task, userId }))
    : [];
}

// Save tasks belonging to one user without overwriting other users.
export function saveTasks(tasks, userId = "default-user") {
  try {
    if (!Array.isArray(tasks)) return false;

    const allTasks = readTaskStorage();

    allTasks[userId] = tasks.map((task) => ({
      ...task,
      userId,
    }));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(allTasks));

    return true;
  } catch (error) {
    console.error("Error saving user tasks:", error);
    return false;
  }
}

// Load every user's tasks for the admin dashboard.
export function loadAllTasks() {
  const allTasks = readTaskStorage();

  return Object.entries(allTasks).flatMap(([userId, tasks]) =>
    Array.isArray(tasks)
      ? tasks.filter(isValidTask).map((task) => ({ ...task, userId }))
      : [],
  );
}

// Save the complete task collection after an admin review.
export function saveAllTasks(tasks) {
  try {
    if (!Array.isArray(tasks)) return false;

    const groupedTasks = {};

    tasks.forEach((task) => {
      if (!isValidTask(task)) return;

      const ownerId = task.userId || "default-user";

      if (!groupedTasks[ownerId]) {
        groupedTasks[ownerId] = [];
      }

      groupedTasks[ownerId].push({
        ...task,
        userId: ownerId,
      });
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(groupedTasks));

    return true;
  } catch (error) {
    console.error("Error saving all tasks:", error);
    return false;
  }
}

// Remove one user's tasks.
export function clearTasks(userId = "default-user") {
  try {
    const allTasks = readTaskStorage();

    delete allTasks[userId];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(allTasks));
  } catch (error) {
    console.error("Error clearing tasks:", error);
  }
}
