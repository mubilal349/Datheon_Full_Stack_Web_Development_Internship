import { ClipboardList, Plus } from "lucide-react";

export default function EmptyState({ hasTasks, onCreate }) {
  return (
    <div className="empty-state" role="status" aria-live="polite">
      <div className="empty-icon" aria-hidden="true">
        <ClipboardList size={30} />
      </div>

      <h3>
        {hasTasks ? "No matching tasks found" : "Your task list is empty"}
      </h3>

      <p>
        {hasTasks
          ? "Try changing your search or filters."
          : "Create your first task and start being productive."}
      </p>

      {!hasTasks && (
        <button type="button" className="primary-button" onClick={onCreate}>
          <Plus size={17} />
          Create Your First Task
        </button>
      )}
    </div>
  );
}
