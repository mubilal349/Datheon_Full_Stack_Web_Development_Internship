import { useEffect, useState } from "react";

import { loadTasks, saveTasks } from "../utils/storage";
import { createTask } from "../utils/taskHelpers";

export default function useTasks() {
  const [tasks, setTasks] = useState(loadTasks);

  // Save tasks automatically
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // CREATE TASK
  function addTask(values) {
    const newTask = createTask(values);

    setTasks((currentTasks) => {
      const minimumOrder = currentTasks.length
        ? Math.min(0, ...currentTasks.map((task) => task.order ?? 0))
        : 0;

      newTask.order = minimumOrder - 1;

      return [newTask, ...currentTasks];
    });
  }

  // UPDATE TASK
  function updateTask(id, values) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              ...values,
              id: task.id,
              createdAt: task.createdAt,
              updatedAt: new Date().toISOString(),
            }
          : task,
      ),
    );
  }

  // DELETE TASK
  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  // COMPLETE / REOPEN TASK
  function toggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) => {
        if (task.id !== id) return task;

        const completed = !task.completed;

        return {
          ...task,
          completed,
          completedAt: completed ? new Date().toISOString() : null,
          updatedAt: new Date().toISOString(),
        };
      }),
    );
  }

  // REORDER TASKS
  function reorderTasks(draggedId, targetId) {
    if (!draggedId || !targetId || draggedId === targetId) {
      return;
    }

    setTasks((currentTasks) => {
      const fromIndex = currentTasks.findIndex((task) => task.id === draggedId);

      const toIndex = currentTasks.findIndex((task) => task.id === targetId);

      if (fromIndex === -1 || toIndex === -1) {
        return currentTasks;
      }

      const reordered = [...currentTasks];

      const [movedTask] = reordered.splice(fromIndex, 1);

      reordered.splice(toIndex, 0, movedTask);

      return reordered.map((task, index) => ({
        ...task,
        order: index,
      }));
    });
  }

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    reorderTasks,
  };
}
