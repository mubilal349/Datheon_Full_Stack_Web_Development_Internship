import { useEffect, useState } from "react";

import { loadTasks, saveTasks } from "../utils/storage";
import { createTask } from "../utils/taskHelpers";
import { prepareAttachment } from "../utils/fileStorage";

const MAX_TOTAL_ATTACHMENT_SIZE = 3 * 1024 * 1024; // 3 MB

export default function useTasks() {
  const [tasks, setTasks] = useState(loadTasks);

  // Save tasks automatically
  useEffect(() => {
    const saved = saveTasks(tasks);

    if (!saved) {
      console.error("Task changes could not be saved.");
    }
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

  // ADD FILE ATTACHMENT
  async function addAttachment(taskId, file) {
    try {
      const taskExists = tasks.some((task) => task.id === taskId);

      if (!taskExists) {
        throw new Error("Task not found.");
      }

      // Check total attachment size across all tasks
      const currentSize = tasks.reduce(
        (total, task) =>
          total +
          (task.attachments || []).reduce(
            (sum, attachment) => sum + attachment.size,
            0,
          ),
        0,
      );

      if (currentSize + file.size > MAX_TOTAL_ATTACHMENT_SIZE) {
        throw new Error("Total attachment storage limit of 3 MB exceeded.");
      }

      // Validate and convert file to Base64
      const attachment = await prepareAttachment(file);

      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === taskId
            ? {
                ...task,
                attachments: [...(task.attachments || []), attachment],
                updatedAt: new Date().toISOString(),
              }
            : task,
        ),
      );

      return { success: true, attachment };
    } catch (error) {
      console.error("Attachment upload error:", error);

      return {
        success: false,
        error: error.message,
      };
    }
  }

  // REMOVE FILE ATTACHMENT
  function removeAttachment(taskId, attachmentId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              attachments: (task.attachments || []).filter(
                (attachment) => attachment.id !== attachmentId,
              ),
              updatedAt: new Date().toISOString(),
            }
          : task,
      ),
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
    addAttachment,
    removeAttachment,
  };
}
