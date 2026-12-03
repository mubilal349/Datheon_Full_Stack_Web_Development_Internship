import {
  CalendarDays,
  Check,
  Clock3,
  Edit3,
  GripVertical,
  Trash2,
} from "lucide-react";

import { formatDueDate, isOverdue } from "../../utils/taskHelpers";

export default function TaskCard({
  task,
  onToggle,
  onEdit,
  onDelete,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
  isDragging,
  isDragOver,
  dragDisabled,
}) {
  const overdue = isOverdue(task);

  return (
    <article
      className={[
        "task-card",
        task.completed ? "task-completed" : "",
        isDragging ? "is-dragging" : "",
        isDragOver ? "is-drag-over" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      draggable={!dragDisabled}
      onDragStart={(event) => onDragStart(event, task.id)}
      onDragOver={(event) => onDragOver(event, task.id)}
      onDragLeave={onDragLeave}
      onDrop={(event) => onDrop(event, task.id)}
      onDragEnd={onDragEnd}
      aria-label={`Task: ${task.title}`}
    >
      {/* Drag Handle */}
      <span
        className="drag-handle"
        title={
          dragDisabled ? "Clear filters to reorder tasks" : "Drag to reorder"
        }
        aria-hidden="true"
      >
        <GripVertical size={18} />
      </span>

      {/* Completion Button */}
      <button
        className={`task-check ${task.completed ? "checked" : ""}`}
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Mark task active" : "Mark task completed"}
        aria-pressed={task.completed}
      >
        {task.completed && <Check size={15} />}
      </button>

      {/* Task Details */}
      <div className="task-main">
        <div className="task-title-row">
          <h3>{task.title}</h3>

          <span
            className={`category-pill category-${(
              task.category || "personal"
            ).toLowerCase()}`}
          >
            {task.category || "Personal"}
          </span>
        </div>

        {task.description && (
          <p className="task-description">{task.description}</p>
        )}

        {/* Task Metadata */}
        <div className="task-meta">
          <span className={overdue && !task.completed ? "overdue" : ""}>
            {overdue && !task.completed ? (
              <Clock3 size={14} />
            ) : (
              <CalendarDays size={14} />
            )}

            {task.dueDate ? formatDueDate(task.dueDate) : "No due date"}

            {overdue && !task.completed && " · Overdue"}
          </span>

          <span className="task-state">
            {task.completed ? "Completed" : "In progress"}
          </span>
        </div>
      </div>

      {/* Task Actions */}
      <div className="task-actions">
        <button
          className="icon-button"
          type="button"
          onClick={() => onEdit(task)}
          aria-label={`Edit ${task.title}`}
          title="Edit task"
        >
          <Edit3 size={16} />
        </button>

        <button
          className="icon-button danger-hover"
          type="button"
          onClick={() => onDelete(task)}
          aria-label={`Delete ${task.title}`}
          title="Delete task"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
}
