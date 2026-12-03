import { useEffect, useState } from "react";

import { loadTasks, saveTasks } from "../utils/storage";
import { createTask } from "../utils/taskHelpers";

export default function useTasks() {
  const [tasks, setTasks] = useState(loadTasks);

  // Automatically persist tasks
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // CREATE
  function addTask(values) {
    const newTask = createTask(values);

    setTasks((currentTasks) => [newTask, ...currentTasks]);
  }

  // UPDATE
  function updateTask(id, values) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              ...values,
              updatedAt: new Date().toISOString(),
            }
          : task,
      ),
    );
  }

  // DELETE
  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  // COMPLETE / ACTIVE
  function toggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) => {
        if (task.id !== id) {
          return task;
        }

        const completed = !task.completed;

        return {
          ...task,
          completed,
          completedAt: completed ? new Date().toISOString() : null,
        };
      }),
    );
  }

  // DRAG AND DROP REORDERING
  function reorderTasks(draggedId, targetId) {
    if (!draggedId || !targetId || draggedId === targetId) {
      return;
    }

    setTasks((currentTasks) => {
      const reordered = [...currentTasks];

      const fromIndex = reordered.findIndex((task) => task.id === draggedId);

      const toIndex = reordered.findIndex((task) => task.id === targetId);

      if (fromIndex === -1 || toIndex === -1) {
        return currentTasks;
      }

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
