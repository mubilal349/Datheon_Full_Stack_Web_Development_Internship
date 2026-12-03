import {
  CalendarDays,
  Check,
  Edit,
  Trash2,
  GripVertical,
  Clock,
  Paperclip,
  FileText,
  Download,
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
      {/* Drag Handle */}
      <div className="drag-handle">
        <GripVertical size={19} />
      </div>

      {/* Completion Checkbox */}
      <button
        type="button"
        className={`task-checkbox ${task.completed ? "checked" : ""}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Mark as active" : "Mark as completed"}
      >
        {task.completed && <Check size={14} />}
      </button>

      {/* Task Details */}
      <div className="task-details">
        {/* Title and Category */}
        <div className="task-title-row">
          <h3>{task.title}</h3>

          <span
            className={`category-badge ${task.category?.toLowerCase() || ""}`}
          >
            {task.category}
          </span>
        </div>

        {/* Description */}
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}

        {/* Attachments */}
        {task.attachments?.length > 0 && (
          <div className="task-attachments">
            <div className="attachment-heading">
              <Paperclip size={15} />
              <span>Attachments ({task.attachments.length})</span>
            </div>

            <div className="attachment-list">
              {task.attachments.map((file, index) => (
                <a
                  key={file.id || index}
                  href={file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="attachment-link"
                  title={file.name || "Open attachment"}
                >
                  <FileText size={16} />

                  <span className="attachment-name">
                    {file.name || "Unnamed file"}
                  </span>

                  <Download size={14} />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Due Date and Status */}
        <div className="task-meta">
          <span className={overdue ? "overdue" : ""}>
            {overdue ? <Clock size={14} /> : <CalendarDays size={14} />}

            {formatDate(task.dueDate)}

            {overdue && " · Overdue"}
          </span>

          <span>{task.completed ? "Completed" : "In progress"}</span>
        </div>
      </div>

      {/* Task Actions */}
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
