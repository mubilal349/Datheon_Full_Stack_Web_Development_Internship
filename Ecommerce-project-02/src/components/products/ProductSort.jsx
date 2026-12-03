import { ArrowDownUp } from "lucide-react";
import { SORT_OPTIONS } from "../../utils/productHelpers";

export default function ProductSort({ sortOption, onSortChange }) {
  return (
    <div className="product-sort">
      <ArrowDownUp size={17} />

      <label htmlFor="product-sort-select">Sort by</label>

      <select
        id="product-sort-select"
        value={sortOption}
        onChange={(event) => onSortChange(event.target.value)}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
