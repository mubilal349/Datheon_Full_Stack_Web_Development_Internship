import { useMemo } from "react";
import {
  CATEGORY_OPTIONS,
  normalizeProductCategory,
} from "../../utils/productHelpers";

export default function CategoryFilter({
  products,
  selectedCategory,
  onCategoryChange,
}) {
  const categoryCounts = useMemo(() => {
    const counts = {
      all: products.length,
      electronics: 0,
      jewelry: 0,
      clothing: 0,
    };

    products.forEach((product) => {
      const category = normalizeProductCategory(product.category);

      if (Object.hasOwn(counts, category)) {
        counts[category] += 1;
      }
    });

    return counts;
  }, [products]);

  return (
    <div className="category-filter">
      {CATEGORY_OPTIONS.map((option) => {
        const active = selectedCategory === option.value;

        return (
          <button
            type="button"
            key={option.value}
            className={`category-filter-button ${active ? "active" : ""}`}
            onClick={() => onCategoryChange(option.value)}
            aria-pressed={active}
          >
            <span>{option.label}</span>

            <span className="category-count">
              {categoryCounts[option.value]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
