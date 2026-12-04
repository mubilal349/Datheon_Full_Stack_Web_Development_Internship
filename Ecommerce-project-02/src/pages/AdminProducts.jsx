import { useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAdmin } from "../context/AdminContext";

import { Plus, Search, Pencil, Trash2, X, Package } from "lucide-react";

import useProducts from "../hooks/useProducts";
import AdminBackButton from "../components/admin/AdminBackButton";

import {
  addAdminProduct,
  updateAdminProduct,
  deleteAdminProduct,
} from "../utils/adminProductStorage";

const EMPTY_FORM = {
  title: "",
  price: "",
  category: "",
  description: "",
  image: "",
  rating: "0",
  reviewCount: "0",
};

export default function AdminProducts() {
  const { isAdminLoggedIn } = useAdmin();

  const { products, loading, error } = useProducts();

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  // Search and filter products
  const filteredProducts = useMemo(() => {
    const query = search.toLowerCase().trim();

    return products.filter((product) =>
      `${product.title} ${product.category}`.toLowerCase().includes(query),
    );
  }, [products, search]);

  // Authentication check after all hooks
  if (!isAdminLoggedIn) {
    return <Navigate to="/admin/login" replace />;
  }

  // Open add product form
  function openAddForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  }

  // Open edit product form
  function openEditForm(product) {
    setEditingId(product.id);

    setForm({
      title: product.title || "",
      price: String(product.price ?? ""),
      category: product.category || "",
      description: product.description || "",
      image: product.image || "",
      rating: String(product.rating?.rate ?? 0),
      reviewCount: String(product.rating?.count ?? 0),
    });

    setShowForm(true);
  }

  // Handle form changes
  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  // Close and reset form
  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  // Add or update product
  function handleSubmit(event) {
    event.preventDefault();

    const ratingValue = Number(form.rating);
    const reviewCountValue = Number(form.reviewCount);
    const priceValue = Number(form.price);

    const productData = {
      title: form.title.trim(),
      price: priceValue,
      category: form.category.trim(),
      description: form.description.trim(),
      image: form.image.trim(),
      rating: {
        rate: ratingValue,
        count: reviewCountValue,
      },
    };

    // Validate product information
    if (
      !productData.title ||
      !productData.category ||
      !productData.description ||
      !productData.image ||
      !Number.isFinite(priceValue) ||
      priceValue < 0 ||
      !Number.isFinite(ratingValue) ||
      ratingValue < 0 ||
      ratingValue > 5 ||
      !Number.isInteger(reviewCountValue) ||
      reviewCountValue < 0
    ) {
      alert(
        "Please enter valid product information. Rating must be between 0 and 5, and reviews must be a non-negative whole number.",
      );
      return;
    }

    if (editingId !== null) {
      updateAdminProduct(editingId, productData);
    } else {
      addAdminProduct(productData);
    }

    closeForm();
  }

  // Delete product
  function handleDelete(product) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.title}"?`,
    );

    if (!confirmed) return;

    deleteAdminProduct(product.id);
  }

  return (
    <main className="admin-content">
      <AdminBackButton />

      {/* Page Header */}
      <section className="admin-welcome-section">
        <div>
          <p className="admin-eyebrow">STORE MANAGEMENT</p>
          <h1>Products</h1>
          <p>Manage your NOVA MARKET product catalog.</p>
        </div>

        <button
          type="button"
          className="admin-primary-button"
          onClick={openAddForm}
        >
          <Plus size={18} />
          Add Product
        </button>
      </section>

      {/* Products Panel */}
      <section className="admin-panel admin-products-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>All Products</h2>
            <p>{products.length} products in your catalog</p>
          </div>

          {/* Search */}
          <div className="admin-header-search">
            <Search size={18} />

            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        {/* Loading and Error States */}
        {loading ? (
          <div className="admin-empty-state">Loading products...</div>
        ) : error ? (
          <div className="admin-empty-state">
            <p>{error}</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="admin-empty-state">
            <Package size={34} />
            <h3>No products found</h3>
            <p>Try another search or add a new product.</p>
          </div>
        ) : (
          /* Products Table */
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Rating</th>
                  <th>Reviews</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="admin-product-cell">
                        <img src={product.image} alt={product.title} />
                        <strong>{product.title}</strong>
                      </div>
                    </td>

                    <td>{product.category}</td>

                    <td>
                      <strong>${Number(product.price || 0).toFixed(2)}</strong>
                    </td>

                    <td>
                      <span className="admin-product-rating">
                        ⭐ {Number(product.rating?.rate ?? 0).toFixed(1)}
                      </span>
                    </td>

                    <td>{product.rating?.count ?? 0}</td>

                    <td>
                      <div className="admin-product-actions">
                        <button
                          type="button"
                          className="admin-icon-button"
                          onClick={() => openEditForm(product)}
                          aria-label={`Edit ${product.title}`}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          className="admin-icon-button danger"
                          onClick={() => handleDelete(product)}
                          aria-label={`Delete ${product.title}`}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Add / Edit Product Modal */}
      {showForm && (
        <div
          className="admin-modal-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeForm();
            }
          }}
        >
          <section
            className="admin-product-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-form-title"
          >
            {/* Modal Header */}
            <div className="admin-modal-heading">
              <div>
                <h2 id="product-form-title">
                  {editingId !== null ? "Edit Product" : "Add Product"}
                </h2>

                <p>Enter the product details below.</p>
              </div>

              <button
                type="button"
                className="admin-icon-button"
                onClick={closeForm}
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            {/* Product Form */}
            <form onSubmit={handleSubmit} className="admin-product-form">
              <label>
                Product Name
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  required
                />
              </label>

              <div className="admin-form-row">
                <label>
                  Price (USD)
                  <input
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="0.00"
                    required
                  />
                </label>

                <label>
                  Category
                  <input
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    placeholder="e.g. electronics"
                    required
                  />
                </label>
              </div>

              <label>
                Image URL
                <input
                  name="image"
                  type="url"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://example.com/product.jpg"
                  required
                />
              </label>

              {/* Rating and Reviews */}
              <div className="admin-form-row">
                <label>
                  Product Rating (0–5)
                  <input
                    name="rating"
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={form.rating}
                    onChange={handleChange}
                    placeholder="4.5"
                    required
                  />
                  <small>Enter a rating between 0 and 5.</small>
                </label>

                <label>
                  Review Count
                  <input
                    name="reviewCount"
                    type="number"
                    min="0"
                    step="1"
                    value={form.reviewCount}
                    onChange={handleChange}
                    placeholder="100"
                    required
                  />
                  <small>Enter the number of reviews.</small>
                </label>
              </div>

              <label>
                Description
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the product..."
                  rows={4}
                  required
                />
              </label>

              {/* Form Actions */}
              <div className="admin-form-actions">
                <button
                  type="button"
                  className="admin-secondary-button"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button type="submit" className="admin-primary-button">
                  {editingId !== null ? "Save Changes" : "Create Product"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
