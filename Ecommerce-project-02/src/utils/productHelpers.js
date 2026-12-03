export const CATEGORY_OPTIONS = [
  { label: "All Products", value: "all" },
  { label: "Electronics", value: "electronics" },
  { label: "Jewelry", value: "jewelry" },
  { label: "Clothing", value: "clothing" },
];

export const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-low" },
  { label: "Price: High to Low", value: "price-high" },
  { label: "Highest Rated", value: "rating-high" },
  { label: "Name: A to Z", value: "name-az" },
];

// Normalize the API category names.
export function normalizeProductCategory(category) {
  const value = category?.toLowerCase().trim();

  if (value === "electronics") {
    return "electronics";
  }

  if (value === "jewelery" || value === "jewelry") {
    return "jewelry";
  }

  if (
    value === "men's clothing" ||
    value === "women's clothing" ||
    value === "clothing"
  ) {
    return "clothing";
  }

  return "other";
}

// Get a readable category name.
export function getCategoryLabel(category) {
  const labels = {
    electronics: "Electronics",
    jewelry: "Jewelry",
    clothing: "Clothing",
    other: "Other",
  };

  return labels[normalizeProductCategory(category)] || "Other";
}

// Filter and sort products.
export function filterAndSortProducts(
  products,
  { category = "all", search = "", sort = "featured" } = {},
) {
  if (!Array.isArray(products)) return [];

  const query = search.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const normalizedCategory = normalizeProductCategory(product.category);

    const matchesCategory =
      category === "all" || normalizedCategory === category;

    const searchableText = [
      product.title,
      product.description,
      product.category,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch = !query || searchableText.includes(query);

    return matchesCategory && matchesSearch;
  });

  // Always sort a copy. Do not mutate the original API array.
  const sortedProducts = [...filteredProducts];

  switch (sort) {
    case "price-low":
      sortedProducts.sort((a, b) => Number(a.price) - Number(b.price));
      break;

    case "price-high":
      sortedProducts.sort((a, b) => Number(b.price) - Number(a.price));
      break;

    case "rating-high":
      sortedProducts.sort(
        (a, b) => Number(b.rating?.rate || 0) - Number(a.rating?.rate || 0),
      );
      break;

    case "name-az":
      sortedProducts.sort((a, b) =>
        (a.title || "").localeCompare(b.title || ""),
      );
      break;

    case "featured":
    default:
      // Preserve the API's original product order.
      break;
  }

  return sortedProducts;
}
