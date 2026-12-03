import { useState } from "react";
import { Star, Package } from "lucide-react";

import { formatCurrency } from "../../utils/formatCurrency";

function formatCategory(category) {
  if (!category) return "General";

  const normalized = category.toLowerCase();

  if (normalized === "jewelery" || normalized === "jewelry") {
    return "Jewelry";
  }

  if (
    normalized === "men's clothing" ||
    normalized === "women's clothing" ||
    normalized === "clothing"
  ) {
    return "Clothing";
  }

  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

export default function ProductCard({ product }) {
  const [imageError, setImageError] = useState(false);

  const rating = product.rating?.rate;
  const ratingCount = product.rating?.count ?? 0;

  return (
    <article className="product-card">
      {/* Product Image */}
      <div className="product-image-wrapper">
        {!imageError ? (
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="product-image-fallback">
            <Package size={36} />
            <span>Image unavailable</span>
          </div>
        )}

        <span className="product-category-badge">
          {formatCategory(product.category)}
        </span>
      </div>

      {/* Product Details */}
      <div className="product-info">
        <p className="product-category">{formatCategory(product.category)}</p>

        <h3 className="product-title" title={product.title}>
          {product.title}
        </h3>

        <p className="product-description">{product.description}</p>

        {/* Product Rating */}
        <div className="product-rating">
          <Star size={15} fill="currentColor" />

          <strong>
            {typeof rating === "number" ? rating.toFixed(1) : "N/A"}
          </strong>

          <span>({ratingCount} reviews)</span>
        </div>

        {/* Product Price */}
        <div className="product-bottom">
          <div>
            <span className="product-price-label">Price</span>
            <strong className="product-price">
              {formatCurrency(product.price)}
            </strong>
          </div>

          <span className="product-id">#{product.id}</span>
        </div>
      </div>
    </article>
  );
}
