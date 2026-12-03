import { STORAGE_KEY } from "../constants/taskConstants";

// Retrieve tasks from LocalStorage
export function loadTasks() {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY);

    if (!storedTasks) {
      return [];
    }

    const parsedTasks = JSON.parse(storedTasks);

    if (!Array.isArray(parsedTasks)) {
      return [];
    }

    return parsedTasks.filter(
      (task) =>
        task && typeof task.id === "string" && typeof task.title === "string",
    );
  } catch (error) {
    console.error("Error loading tasks:", error);
    return [];
  }
}

// Save tasks to LocalStorage
export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

    return true;
  } catch (error) {
    console.error("Error saving tasks:", error);
    return false;
  }
}

// Remove all saved tasks
export function clearTasks() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error clearing tasks:", error);
  }
}
