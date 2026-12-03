import { Search, X } from "lucide-react";

const filters = [
  { label: "All tasks", value: "all" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
];

export default function TaskFilters({
  status,
  onStatusChange,
  category,
  onCategoryChange,
  search,
  onSearchChange,
}) {
  return (
    <div className="toolbar">
      {/* Status Filters */}
      <div
        className="filter-tabs"
        role="group"
        aria-label="Filter tasks by status"
      >
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={`filter-tab ${
              status === filter.value ? "selected" : ""
            }`}
            onClick={() => onStatusChange(filter.value)}
            aria-pressed={status === filter.value}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Search and Category */}
      <div className="toolbar-right">
        <label className="search-box">
          <Search size={17} aria-hidden="true" />

          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search tasks..."
            aria-label="Search tasks"
          />

          {search && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              title="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </label>

        <select
          className="category-filter"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
          aria-label="Filter tasks by category"
        >
          <option value="all">All categories</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Study">Study</option>
        </select>
      </div>
    </div>
  );
}
