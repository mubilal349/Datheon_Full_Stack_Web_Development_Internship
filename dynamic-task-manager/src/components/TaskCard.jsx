import { CalendarDays, Check, Clock3, Edit3, GripVertical, MoreHorizontal, Trash2 } from "lucide-react";
import { formatDueDate, isOverdue } from "../utils/taskHelpers";

export default function TaskCard({ task, onToggle, onEdit, onDelete, onDragStart, onDragOver, onDrop }) {
  const overdue = isOverdue(task);

  return (
    <article
      className={`task-card ${task.completed ? "task-completed" : ""}`}
      draggable
      onDragStart={(event) => onDragStart(event, task.id)}
      onDragOver={onDragOver}
      onDrop={(event) => onDrop(event, task.id)}
    >
      <span className="drag-handle" title="Drag to reorder"><GripVertical size={18} /></span>
      <button
        className={`task-check ${task.completed ? "checked" : ""}`}
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Mark task active" : "Mark task completed"}
      >
        {task.completed && <Check size={15} />}
      </button>

      <div className="task-main">
        <div className="task-title-row">
          <h3>{task.title}</h3>
          <span className={`category-pill category-${task.category.toLowerCase()}`}>{task.category}</span>
        </div>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span className={overdue ? "overdue" : ""}>
            {overdue ? <Clock3 size={14} /> : <CalendarDays size={14} />}
            {task.dueDate ? formatDueDate(task.dueDate) : "No due date"}
            {overdue && " · Overdue"}
          </span>
          <span className="task-state">{task.completed ? "Completed" : "In progress"}</span>
        </div>
      </div>

      <div className="task-actions">
        <button className="icon-button" type="button" onClick={() => onEdit(task)} aria-label="Edit task">
          <Edit3 size={16} />
        </button>
        <button className="icon-button danger-hover" type="button" onClick={() => onDelete(task.id)} aria-label="Delete task">
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
}
