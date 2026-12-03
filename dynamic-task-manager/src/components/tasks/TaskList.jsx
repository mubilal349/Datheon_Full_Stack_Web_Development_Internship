import TaskCard from "./TaskCard";
import EmptyState from "./EmptyState";

export default function TaskList({
  tasks,
  hasTasks,
  onCreate,
  onToggle,
  onEdit,
  onDelete,
  onDragStart,
  onDragOver,
  onDrop,
}) {
  if (tasks.length === 0) {
    return <EmptyState hasTasks={hasTasks} onCreate={onCreate} />;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          onDragStart={onDragStart}
          onDragOver={onDragOver}
          onDrop={onDrop}
        />
      ))}
    </div>
  );
}
