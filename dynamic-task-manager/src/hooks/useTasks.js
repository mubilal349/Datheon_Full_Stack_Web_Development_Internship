import { useEffect, useState } from "react";

import {
  loadTasks,
  saveTasks,
  loadAllTasks,
  saveAllTasks,
} from "../utils/storage";

import { createTask } from "../utils/taskHelpers";
import { prepareAttachment } from "../utils/fileStorage";

const MAX_TOTAL_ATTACHMENT_SIZE = 3 * 1024 * 1024;

export default function useTasks(userId, isAdmin = false) {
  const [tasks, setTasks] = useState(() =>
    isAdmin ? loadAllTasks() : loadTasks(userId),
  );

  function saveCurrentTasks(updatedTasks) {
    const saved = isAdmin
      ? saveAllTasks(updatedTasks)
      : saveTasks(updatedTasks, userId);

    if (!saved) {
      console.error("Unable to persist task changes.");
      return false;
    }

    setTasks(updatedTasks);
    return true;
  }

  // Keep localStorage synchronized with React state.
  useEffect(() => {
    if (isAdmin) {
      saveAllTasks(tasks);
    } else if (userId) {
      saveTasks(tasks, userId);
    }
  }, [tasks, userId, isAdmin]);

  // Create a task for the current user.
  function addTask(values) {
    if (isAdmin || !userId) return null;

    const newTask = {
      ...createTask(values),
      userId,
      status: "in-progress",
      completed: false,
      completedAt: null,
      submittedAt: null,
      reviewComment: "",
    };

    const minimumOrder = tasks.length
      ? Math.min(0, ...tasks.map((task) => task.order ?? 0))
      : 0;

    newTask.order = minimumOrder - 1;

    const updatedTasks = [newTask, ...tasks];

    return saveCurrentTasks(updatedTasks) ? newTask : null;
  }

  // Edit a user's own task.
  function updateTask(id, values) {
    if (isAdmin) return null;

    const existingTask = tasks.find((task) => task.id === id);

    if (
      !existingTask ||
      existingTask.userId !== userId ||
      !["in-progress", "rejected"].includes(
        existingTask.status || "in-progress",
      )
    ) {
      return null;
    }

    const updatedTask = {
      ...existingTask,
      ...values,
      id: existingTask.id,
      userId: existingTask.userId,
      status: existingTask.status || "in-progress",
      completed: false,
      completedAt: null,
      createdAt: existingTask.createdAt,
      updatedAt: new Date().toISOString(),
    };

    const updatedTasks = tasks.map((task) =>
      task.id === id ? updatedTask : task,
    );

    return saveCurrentTasks(updatedTasks) ? updatedTask : null;
  }

  // Delete a task owned by the current user.
  function deleteTask(id) {
    if (isAdmin) return false;

    const existingTask = tasks.find((task) => task.id === id);

    if (
      !existingTask ||
      existingTask.userId !== userId ||
      !["in-progress", "rejected"].includes(
        existingTask.status || "in-progress",
      )
    ) {
      return false;
    }

    const updatedTasks = tasks.filter((task) => task.id !== id);

    return saveCurrentTasks(updatedTasks);
  }

  // Submit a new or rejected task for admin review.
  function submitTask(id) {
    if (isAdmin) return false;

    const existingTask = tasks.find((task) => task.id === id);

    if (
      !existingTask ||
      existingTask.userId !== userId ||
      !["in-progress", "rejected"].includes(
        existingTask.status || "in-progress",
      )
    ) {
      return false;
    }

    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            status: "under-review",
            completed: false,
            completedAt: null,
            submittedAt: new Date().toISOString(),
            reviewComment: "",
            updatedAt: new Date().toISOString(),
          }
        : task,
    );

    return saveCurrentTasks(updatedTasks);
  }

  // Admin approves a submitted task.
  function approveTask(id) {
    if (!isAdmin) return false;

    const existingTask = tasks.find((task) => task.id === id);

    if (!existingTask || existingTask.status !== "under-review") {
      return false;
    }

    const now = new Date().toISOString();

    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            status: "approved",
            completed: true,
            completedAt: now,
            reviewedAt: now,
            reviewComment: "",
            updatedAt: now,
          }
        : task,
    );

    return saveCurrentTasks(updatedTasks);
  }

  // Admin rejects a submitted task with feedback.
  function rejectTask(id, comment) {
    if (!isAdmin || !comment?.trim()) return false;

    const existingTask = tasks.find((task) => task.id === id);

    if (!existingTask || existingTask.status !== "under-review") {
      return false;
    }

    const now = new Date().toISOString();

    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            status: "rejected",
            completed: false,
            completedAt: null,
            reviewedAt: now,
            reviewComment: comment.trim(),
            updatedAt: now,
          }
        : task,
    );

    return saveCurrentTasks(updatedTasks);
  }

  // Add an attachment to a user's task.
  async function addAttachment(taskId, file) {
    try {
      if (isAdmin) {
        throw new Error("Admin cannot upload user task attachments.");
      }

      const task = tasks.find((item) => item.id === taskId);

      if (
        !task ||
        task.userId !== userId ||
        !["in-progress", "rejected"].includes(task.status || "in-progress")
      ) {
        throw new Error("This task cannot accept attachments.");
      }

      const currentSize = tasks.reduce(
        (total, item) =>
          total +
          (item.attachments || []).reduce(
            (sum, attachment) => sum + (attachment.size || 0),
            0,
          ),
        0,
      );

      if (currentSize + file.size > MAX_TOTAL_ATTACHMENT_SIZE) {
        throw new Error("Total attachment storage limit of 3 MB exceeded.");
      }

      const attachment = await prepareAttachment(file);

      const updatedTasks = tasks.map((item) =>
        item.id === taskId
          ? {
              ...item,
              attachments: [...(item.attachments || []), attachment],
              updatedAt: new Date().toISOString(),
            }
          : item,
      );

      if (!saveCurrentTasks(updatedTasks)) {
        throw new Error("Unable to save attachment.");
      }

      return { success: true, attachment };
    } catch (error) {
      console.error("Attachment upload error:", error);

      return {
        success: false,
        error: error.message || "Attachment upload failed.",
      };
    }
  }

  // Remove an attachment.
  function removeAttachment(taskId, attachmentId) {
    if (isAdmin) return false;

    const task = tasks.find((item) => item.id === taskId);

    if (
      !task ||
      task.userId !== userId ||
      !["in-progress", "rejected"].includes(task.status || "in-progress")
    ) {
      return false;
    }

    const updatedTasks = tasks.map((item) =>
      item.id === taskId
        ? {
            ...item,
            attachments: (item.attachments || []).filter(
              (attachment) => attachment.id !== attachmentId,
            ),
            updatedAt: new Date().toISOString(),
          }
        : item,
    );

    return saveCurrentTasks(updatedTasks);
  }

  // Reorder draggable tasks.
  function reorderTasks(draggedId, targetId) {
    if (isAdmin || !draggedId || !targetId || draggedId === targetId) {
      return;
    }

    const draggedTask = tasks.find((task) => task.id === draggedId);
    const targetTask = tasks.find((task) => task.id === targetId);

    const canMove = (task) =>
      task &&
      ["in-progress", "rejected"].includes(task.status || "in-progress");

    if (!canMove(draggedTask) || !canMove(targetTask)) return;

    const fromIndex = tasks.findIndex((task) => task.id === draggedId);
    const toIndex = tasks.findIndex((task) => task.id === targetId);

    if (fromIndex === -1 || toIndex === -1) return;

    const reordered = [...tasks];
    const [movedTask] = reordered.splice(fromIndex, 1);

    reordered.splice(toIndex, 0, movedTask);

    const updatedTasks = reordered.map((task, index) => ({
      ...task,
      order: index,
    }));

    saveCurrentTasks(updatedTasks);
  }

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    submitTask,
    approveTask,
    rejectTask,
    reorderTasks,
    addAttachment,
    removeAttachment,
  };
}
