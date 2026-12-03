import { AlertCircle, PackageSearch, RefreshCw } from "lucide-react";

import ProductCard from "./ProductCard";

function ProductSkeleton() {
  return (
    <article className="product-card skeleton-card">
      <div className="skeleton-image skeleton" />

      <div className="product-info skeleton-info">
        <div className="skeleton skeleton-category" />
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-description" />
        <div className="skeleton skeleton-description short" />
        <div className="skeleton skeleton-price" />
      </div>
    </article>
  );
}

export default function ProductGrid({
  products,
  loading,
  error,
  onRetry,
  emptyTitle = "No products available",
  emptyDescription = "Please check back later.",
}) {
  if (loading) {
    return (
      <div className="product-grid">
        {Array.from({ length: 8 }).map((_, index) => (
          <ProductSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="catalog-message">
        <div className="catalog-message-icon error">
          <AlertCircle size={30} />
        </div>

        <h3>Unable to load products</h3>

        <p>{error}</p>

        <button type="button" className="retry-button" onClick={onRetry}>
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="catalog-message">
        <div className="catalog-message-icon">
          <PackageSearch size={30} />
        </div>

        <h3>{emptyTitle}</h3>

        <p>{emptyDescription}</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
