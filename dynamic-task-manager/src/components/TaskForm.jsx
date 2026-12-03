import { useEffect, useState } from "react";
import { X, Plus, Save } from "lucide-react";
import { CATEGORIES } from "../utils/taskHelpers";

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
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.title.trim()) {
      setError("Please enter a task title.");
      return;
    }
    onSubmit({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
    });
    setForm(emptyForm);
    setError("");
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="task-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-heading">
          <div>
            <p className="eyebrow">{editingTask ? "UPDATE TASK" : "NEW TASK"}</p>
            <h2 id="task-modal-title">{editingTask ? "Edit your task" : "Create a task"}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close">
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="task-form">
          <label>
            Task title <span className="required">*</span>
            <input
              autoFocus
              name="title"
              value={form.title}
              onChange={updateField}
              placeholder="e.g. Complete project documentation"
              maxLength={100}
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={updateField}
              placeholder="Add a few details about this task..."
              rows={3}
              maxLength={500}
            />
          </label>

          <div className="form-row">
            <label>
              Category
              <select name="category" value={form.category} onChange={updateField}>
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </label>
            <label>
              Due date
              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={updateField}
              />
            </label>
          </div>

          {error && <p className="form-error" role="alert">{error}</p>}

          <div className="modal-actions">
            <button type="button" className="button button-ghost" onClick={onClose}>Cancel</button>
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
