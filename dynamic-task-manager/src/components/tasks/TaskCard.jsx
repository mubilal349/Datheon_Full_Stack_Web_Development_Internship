import {
  CalendarDays,
  Check,
  Edit,
  Trash2,
  GripVertical,
  Clock,
  Paperclip,
  FileText,
  FileDown,
  Download,
  Send,
  RotateCcw,
} from "lucide-react";

import { formatDate, isOverdue } from "../../utils/dateUtils";
import { generateTaskPDF } from "../../utils/generateTaskPDF";

export default function TaskCard({
  task,
  onResubmit,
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
  const status = task.status || (task.completed ? "approved" : "in-progress");

  const isUnderReview = status === "under-review";
  const isApproved = status === "approved";
  const isRejected = status === "rejected";

  const overdue = !isApproved && !isUnderReview && isOverdue(task);

  const statusLabels = {
    "in-progress": "In Progress",
    "under-review": "Under Review",
    approved: "Approved",
    rejected: "Rejected",
  };

  const canEdit = status === "in-progress" || isRejected;
  const canDelete = canEdit;
  const canDrag = canEdit && !dragDisabled;

  function handleSubmit() {
    if (!onResubmit) return;

    const message = isRejected
      ? `Resubmit "${task.title}" for admin review?`
      : `Submit "${task.title}" for admin review?`;

    if (window.confirm(message)) {
      onResubmit(task.id);
    }
  }

  return (
    <article
      className={[
        "task-card",
        isApproved ? "completed" : "",
        isUnderReview ? "status-review" : "",
        isRejected ? "status-rejected" : "",
        isDragging ? "is-dragging" : "",
        isDragOver ? "is-drag-over" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      draggable={canDrag}
      onDragStart={(event) => {
        if (canDrag) {
          onDragStart?.(event, task.id);
        } else {
          event.preventDefault();
        }
      }}
      onDragOver={(event) => {
        if (!dragDisabled && canDrag) {
          onDragOver?.(event, task.id);
        }
      }}
      onDragLeave={onDragLeave}
      onDrop={(event) => onDrop?.(event, task.id)}
      onDragEnd={onDragEnd}
    >
      {/* Drag Handle */}
      <div className="drag-handle">
        <GripVertical size={19} />
      </div>

      {/* Approval Status Indicator */}
      <div
        className={`task-checkbox ${
          isApproved ? "checked" : ""
        } ${isUnderReview ? "reviewing" : ""}`}
        aria-label={`Task status: ${statusLabels[status] || status}`}
        title={statusLabels[status] || status}
      >
        {isApproved && <Check size={14} />}
        {isUnderReview && <Clock size={14} />}
      </div>

      {/* Task Details */}
      <div className="task-details">
        <div className="task-title-row">
          <h3>{task.title}</h3>

          <span
            className={`category-badge ${task.category?.toLowerCase() || ""}`}
          >
            {task.category}
          </span>
        </div>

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

          <span className={`task-status status-${status}`}>
            {statusLabels[status] || "In Progress"}
          </span>
        </div>

        {/* Admin Feedback */}
        {isRejected && task.reviewComment && (
          <div className="task-review-feedback">
            <strong>Admin feedback:</strong>
            <p>{task.reviewComment}</p>
          </div>
        )}

        {/* Submission Date */}
        {task.submittedAt && (
          <p className="task-submission-date">
            Submitted: {formatDate(task.submittedAt)}
          </p>
        )}
      </div>

      {/* Task Actions */}
      <div className="task-actions">
        <button
          type="button"
          className="icon-button pdf-button"
          onClick={() => generateTaskPDF(task)}
          aria-label="Export task as PDF"
          title="Export PDF"
        >
          <FileDown size={17} />
        </button>

        {canEdit && (
          <button
            type="button"
            className="icon-button"
            onClick={() => onEdit?.(task)}
            aria-label="Edit task"
            title="Edit task"
          >
            <Edit size={17} />
          </button>
        )}

        {canDelete && (
          <button
            type="button"
            className="icon-button delete-button"
            onClick={() => onDelete?.(task)}
            aria-label="Delete task"
            title="Delete task"
          >
            <Trash2 size={17} />
          </button>
        )}

        {status === "in-progress" && (
          <button
            type="button"
            className="icon-button submit-task-button"
            onClick={handleSubmit}
            aria-label="Submit task for review"
            title="Submit for review"
          >
            <Send size={17} />
          </button>
        )}

        {isRejected && (
          <button
            type="button"
            className="icon-button resubmit-button"
            onClick={handleSubmit}
            aria-label="Resubmit rejected task"
            title="Resubmit task"
          >
            <RotateCcw size={17} />
          </button>
        )}
      </div>
    </article>
  );
}
