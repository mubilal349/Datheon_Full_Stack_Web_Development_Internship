import TaskCard from "./TaskCard";
import EmptyState from "./EmptyState";

export default function TaskList({
  tasks,
  hasTasks,
  onCreate,
  onToggle,
  onResubmit,
  onEdit,
  onDelete,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
  draggedId,
  dragOverId,
  dragDisabled,
}) {
  if (tasks.length === 0) {
    return <EmptyState hasTasks={hasTasks} onCreate={onCreate} />;
  }

  return (
    <div
      className={`task-list ${dragDisabled ? "drag-disabled" : ""}`}
      aria-label="Your task list"
    >
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onResubmit={onResubmit}
          onEdit={onEdit}
          onDelete={onDelete}
          onDragStart={onDragStart}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onDragEnd={onDragEnd}
          isDragging={draggedId === task.id}
          isDragOver={dragOverId === task.id}
          dragDisabled={dragDisabled}
        />
      ))}
    </div>
  );
}
