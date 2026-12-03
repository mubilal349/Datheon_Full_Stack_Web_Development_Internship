import {
  CalendarDays,
  Check,
  Edit,
  Trash2,
  GripVertical,
  Clock,
} from "lucide-react";

import { formatDate, isOverdue } from "../../utils/dateUtils";

export default function TaskCard({
  task,
  onToggle,
  onEdit,
  onDelete,
  onDragStart,
  onDragOver,
  onDrop,
}) {
  const overdue = isOverdue(task);

  return (
    <article
      className={`task-card ${task.completed ? "completed" : ""}`}
      draggable
      onDragStart={(event) => onDragStart(event, task.id)}
      onDragOver={onDragOver}
      onDrop={(event) => onDrop(event, task.id)}
    >
      <div className="drag-handle">
        <GripVertical size={19} />
      </div>

      <button
        type="button"
        className={`task-checkbox ${task.completed ? "checked" : ""}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Mark as active" : "Mark as completed"}
      >
        {task.completed && <Check size={14} />}
      </button>

      <div className="task-details">
        <div className="task-title-row">
          <h3>{task.title}</h3>

          <span className={`category-badge ${task.category.toLowerCase()}`}>
            {task.category}
          </span>
        </div>

        {task.description && (
          <p className="task-description">{task.description}</p>
        )}

        <div className="task-meta">
          <span className={overdue ? "overdue" : ""}>
            {overdue ? <Clock size={14} /> : <CalendarDays size={14} />}

            {formatDate(task.dueDate)}

            {overdue && " · Overdue"}
          </span>

          <span>{task.completed ? "Completed" : "In progress"}</span>
        </div>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="icon-button"
          onClick={() => onEdit(task)}
          aria-label="Edit task"
        >
          <Edit size={17} />
        </button>

        <button
          type="button"
          className="icon-button delete-button"
          onClick={() => onDelete(task)}
          aria-label="Delete task"
        >
          <Trash2 size={17} />
        </button>
      </div>
    </article>
  );
}
