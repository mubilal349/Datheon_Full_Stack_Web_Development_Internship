import { useEffect, useState } from "react";

import { X, Plus, Save } from "lucide-react";

import { CATEGORIES } from "../../utils/taskHelpers";

const emptyForm = {
  title: "",
  description: "",
  category: "Work",
  dueDate: "",
};

export default function TaskForm({ isOpen, onClose, onSubmit, editingTask }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title ?? "",
        description: editingTask.description ?? "",
        category: editingTask.category ?? "Work",
        dueDate: editingTask.dueDate ?? "",
      });
    } else {
      setForm(emptyForm);
    }

    setError("");
  }, [editingTask, isOpen]);

  if (!isOpen) return null;

  function updateField(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    if (name === "title") {
      setError("");
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = form.title.trim();

    if (!trimmedTitle) {
      setError("Please enter a task title.");
      return;
    }

    if (trimmedTitle.length < 3) {
      setError("Task title must contain at least 3 characters.");
      return;
    }

    onSubmit({
      ...form,
      title: trimmedTitle,
      description: form.description.trim(),
    });

    setForm(emptyForm);
    setError("");
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="task-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
      >
        {/* Modal Header */}
        <div className="modal-heading">
          <div>
            <p className="eyebrow">
              {editingTask ? "UPDATE TASK" : "NEW TASK"}
            </p>

            <h2 id="task-modal-title">
              {editingTask ? "Edit your task" : "Create a task"}
            </h2>
          </div>

          <button
            className="icon-button"
            type="button"
            onClick={onClose}
            aria-label="Close task form"
            title="Close"
          >
            <X size={19} />
          </button>
        </div>

        {/* Task Form */}
        <form onSubmit={handleSubmit} className="task-form">
          <label htmlFor="task-title">
            Task title <span className="required">*</span>
            <input
              id="task-title"
              autoFocus
              name="title"
              value={form.title}
              onChange={updateField}
              placeholder="e.g. Complete project documentation"
              maxLength={100}
              required
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "task-title-error" : undefined}
            />
          </label>

          <label htmlFor="task-description">
            Description
            <textarea
              id="task-description"
              name="description"
              value={form.description}
              onChange={updateField}
              placeholder="Add a few details about this task..."
              rows={3}
              maxLength={500}
            />
          </label>

          <div className="form-row">
            <label htmlFor="task-category">
              Category
              <select
                id="task-category"
                name="category"
                value={form.category}
                onChange={updateField}
              >
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <label htmlFor="task-due-date">
              Due date
              <input
                id="task-due-date"
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={updateField}
              />
            </label>
          </div>

          {error && (
            <p className="form-error" id="task-title-error" role="alert">
              {error}
            </p>
          )}

          {/* Modal Actions */}
          <div className="modal-actions">
            <button
              type="button"
              className="button button-ghost"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="button button-primary">
              {editingTask ? <Save size={17} /> : <Plus size={17} />}

              {editingTask ? "Save changes" : "Create task"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
