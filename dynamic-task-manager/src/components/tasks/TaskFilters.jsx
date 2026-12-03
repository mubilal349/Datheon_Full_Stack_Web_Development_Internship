import { Search } from "lucide-react";

import { CATEGORIES, STATUS_FILTERS } from "../../constants/taskConstants";

export default function TaskFilters({
  status,
  onStatusChange,
  category,
  onCategoryChange,
  search,
  onSearchChange,
}) {
  return (
    <div className="task-toolbar">
      <div className="filter-tabs">
        {STATUS_FILTERS.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={
              status === filter.value ? "filter-tab active" : "filter-tab"
            }
            onClick={() => onStatusChange(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="toolbar-controls">
        <div className="search-box">
          <Search size={17} />

          <input
            type="search"
            placeholder="Search tasks..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>

        <select
          className="category-select"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="all">All Categories</option>

          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
