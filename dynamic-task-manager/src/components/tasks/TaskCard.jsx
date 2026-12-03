import {
  CalendarDays,
  Check,
  Pencil,
  Trash2,
  GripVertical,
  Clock,
  Paperclip,
  FileText,
  FileDown,
  ExternalLink,
} from "lucide-react";

import { formatDate, isOverdue } from "../../utils/dateUtils";
import { generateTaskPDF } from "../../utils/generateTaskPDF";

export default function TaskCard({
  task,
  onToggle,
  onEdit,
  onDelete,
  onDragStart,
  onDragOver,
  onDrop,
}) {
  const overdue = !task.completed && isOverdue(task);
  const category = task.category || "General";

  const categorySlug = category.toLowerCase().replace(/\s+/g, "-");

  const attachments = task.attachments || [];

  return (
    <article
      className={`task-card ${task.completed ? "completed" : ""} ${
        overdue ? "is-overdue" : ""
      }`}
      draggable
      onDragStart={(event) => onDragStart(event, task.id)}
      onDragOver={onDragOver}
      onDrop={(event) => onDrop(event, task.id)}
    >
      {/* Drag Handle */}
      <div className="drag-handle" title="Drag to reorder">
        <GripVertical size={18} />
      </div>

      {/* Completion Checkbox */}
      <button
        type="button"
        className={`task-checkbox ${task.completed ? "checked" : ""}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Mark as active" : "Mark as completed"}
        aria-pressed={task.completed}
      >
        {task.completed && <Check size={14} strokeWidth={3} />}
      </button>

      {/* Task Information */}
      <div className="task-details">
        {/* Title and Category */}
        <div className="task-title-row">
          <h3>{task.title}</h3>

          <span className={`category-badge ${categorySlug}`}>{category}</span>
        </div>

        {/* Description */}
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}

        {/* Attachments */}
        {attachments.length > 0 && (
          <div className="task-attachments">
            <div className="attachment-heading">
              <Paperclip size={13} />

              <span>
                {attachments.length}{" "}
                {attachments.length === 1 ? "Attachment" : "Attachments"}
              </span>
            </div>

            <div className="task-attachment-list">
              {attachments.map((file, index) => (
                <a
                  key={file.id || index}
                  href={file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="task-attachment-chip"
                  title={file.name || "Open attachment"}
                >
                  <FileText size={14} />

                  <span className="attachment-name">
                    {file.name || "Unnamed file"}
                  </span>

                  <ExternalLink size={12} />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Due Date and Status */}
        <div className="task-meta">
          <span className={`meta-date ${overdue ? "overdue" : ""}`}>
            {overdue ? <Clock size={14} /> : <CalendarDays size={14} />}

            {formatDate(task.dueDate)}
          </span>

          <span className="meta-divider">•</span>

          <span
            className={`status-pill ${
              task.completed ? "status-done" : "status-active"
            }`}
          >
            <span className="status-dot" />

            {task.completed ? "Completed" : "In progress"}
          </span>

          {overdue && <span className="overdue-tag">Overdue</span>}
        </div>
      </div>

      {/* Task Actions */}
      <div className="task-actions">
        <button
          type="button"
          className="icon-button pdf-button"
          onClick={() => generateTaskPDF(task)}
          title="Export PDF"
          aria-label="Export task as PDF"
        >
          <FileDown size={17} />
        </button>

        <button
          type="button"
          className="icon-button edit-button"
          onClick={() => onEdit(task)}
          title="Edit task"
          aria-label="Edit task"
        >
          <Pencil size={17} />
        </button>

        <button
          type="button"
          className="icon-button delete-button"
          onClick={() => onDelete(task)}
          title="Delete task"
          aria-label="Delete task"
        >
          <Trash2 size={17} />
        </button>
      </div>
    </article>
  );
}
