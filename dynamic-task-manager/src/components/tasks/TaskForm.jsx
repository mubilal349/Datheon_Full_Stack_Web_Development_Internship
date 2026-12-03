import { useEffect, useState } from "react";

import { Plus, Save, X } from "lucide-react";

import {
  CATEGORIES,
  EMPTY_TASK_FORM,
  MAX_TITLE_LENGTH,
  MAX_DESCRIPTION_LENGTH,
} from "../../constants/taskConstants";

import FileUpload from "./FileUpload";

export default function TaskForm({
  isOpen,
  onClose,
  onSubmit,
  editingTask,
  addAttachment,
  removeAttachment,
}) {
  const [form, setForm] = useState(EMPTY_TASK_FORM);
  const [error, setError] = useState("");
  const [pendingAttachments, setPendingAttachments] = useState([]);

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description,
        category: editingTask.category,
        dueDate: editingTask.dueDate || "",
      });
    } else {
      setForm(EMPTY_TASK_FORM);
    }

    setPendingAttachments([]);
    setError("");
  }, [editingTask, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    function handleEscape(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      dueDate: form.dueDate,

      // Attachments selected before task creation
      ...(editingTask
        ? {}
        : {
            attachments: pendingAttachments,
          }),
    });
  }

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <section
        className="task-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-form-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <p className="eyebrow">
              {editingTask ? "UPDATE TASK" : "NEW TASK"}
            </p>

            <h2 id="task-form-title">
              {editingTask ? "Edit Task" : "Create New Task"}
            </h2>
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={20} />
          </button>
        </div>

        <form className="task-form" onSubmit={handleSubmit}>
          <label>
            Task Title <span>*</span>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter task title"
              maxLength={MAX_TITLE_LENGTH}
              required
              autoFocus
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter task description"
              rows={4}
              maxLength={MAX_DESCRIPTION_LENGTH}
            />
          </label>

          <div className="form-row">
            <label>
              Category
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Due Date
              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
              />
            </label>
          </div>

          {/* FILE ATTACHMENTS */}
          <FileUpload
            taskId={editingTask?.id}
            attachments={
              editingTask ? editingTask.attachments || [] : pendingAttachments
            }
            onAddAttachment={addAttachment}
            onRemoveAttachment={removeAttachment}
            pendingMode={!editingTask}
            onPendingAttachmentsChange={setPendingAttachments}
          />

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="primary-button">
              {editingTask ? <Save size={17} /> : <Plus size={17} />}

              {editingTask ? "Save Changes" : "Create Task"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
