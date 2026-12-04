import { useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAdmin } from "../context/AdminContext";
import AdminBackButton from "../components/admin/AdminBackButton";

import {
  Search,
  Warehouse,
  Package,
  AlertTriangle,
  CircleCheck,
  Pencil,
  X,
} from "lucide-react";

import useProducts from "../hooks/useProducts";

import { getInventory, updateProductStock } from "../utils/inventoryStorage";

const LOW_STOCK_LIMIT = 5;

export default function AdminInventory() {
  const { isAdminLoggedIn } = useAdmin();
  const { products, loading, error } = useProducts();

  const [inventory, setInventory] = useState(() => getInventory());
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState("");

  if (!isAdminLoggedIn) {
    return <Navigate to="/admin/login" replace />;
  }

  const inventoryProducts = useMemo(() => {
    const query = search.toLowerCase().trim();

    return products.filter((product) =>
      `${product.title} ${product.category}`.toLowerCase().includes(query),
    );
  }, [products, search]);

  const stockValues = products.map((product) => {
    const value = inventory[String(product.id)];

    return Number.isInteger(value) && value >= 0 ? value : null;
  });

  const trackedProducts = stockValues.filter((stock) => stock !== null);

  const totalUnits = trackedProducts.reduce((total, stock) => total + stock, 0);

  const lowStockCount = trackedProducts.filter(
    (stock) => stock > 0 && stock <= LOW_STOCK_LIMIT,
  ).length;

  const outOfStockCount = trackedProducts.filter((stock) => stock === 0).length;

  function openStockForm(product) {
    setSelectedProduct(product);

    const currentStock = inventory[String(product.id)];

    setQuantity(Number.isInteger(currentStock) ? String(currentStock) : "");
  }

  function closeStockForm() {
    setSelectedProduct(null);
    setQuantity("");
  }

  function handleStockUpdate(event) {
    event.preventDefault();

    const stock = Number(quantity);

    if (!Number.isInteger(stock) || stock < 0) {
      alert("Please enter a valid stock quantity.");
      return;
    }

    const success = updateProductStock(selectedProduct.id, stock);

    if (!success) {
      alert("Unable to update product stock.");
      return;
    }

    setInventory(getInventory());
    closeStockForm();
  }

  function getStockStatus(product) {
    const stock = inventory[String(product.id)];

    if (!Number.isInteger(stock) || stock < 0) {
      return {
        label: "Not Set",
        className: "not-set",
      };
    }

    if (stock === 0) {
      return {
        label: "Out of Stock",
        className: "out-of-stock",
      };
    }

    if (stock <= LOW_STOCK_LIMIT) {
      return {
        label: "Low Stock",
        className: "low-stock",
      };
    }

    return {
      label: "In Stock",
      className: "in-stock",
    };
  }

  if (loading) {
    return (
      <main className="admin-content">
        <div className="admin-empty-state">Loading inventory...</div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="admin-content">
        <div className="admin-empty-state">
          <p>{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-content">
      <AdminBackButton />
      <section className="admin-welcome-section">
        <div>
          <p className="admin-eyebrow">STORE MANAGEMENT</p>
          <h1>Inventory</h1>
          <p>Monitor product stock and manage available quantities.</p>
        </div>
      </section>

      <section className="admin-stats-grid">
        <article className="admin-stat-card">
          <span>Total Products</span>
          <h2>{products.length}</h2>
          <Package size={22} />
        </article>

        <article className="admin-stat-card">
          <span>Tracked Stock Units</span>
          <h2>{totalUnits}</h2>
          <Warehouse size={22} />
        </article>

        <article className="admin-stat-card">
          <span>Low Stock</span>
          <h2>{lowStockCount}</h2>
          <AlertTriangle size={22} />
        </article>

        <article className="admin-stat-card">
          <span>Out of Stock</span>
          <h2>{outOfStockCount}</h2>
          <CircleCheck size={22} />
        </article>
      </section>

      <section className="admin-panel admin-products-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Product Inventory</h2>
            <p>Set and monitor stock for your store products.</p>
          </div>

          <div className="admin-header-search">
            <Search size={18} />

            <input
              type="search"
              placeholder="Search inventory..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        {inventoryProducts.length === 0 ? (
          <div className="admin-empty-state">
            <Package size={34} />
            <h3>No products found</h3>
            <p>Try searching with another product name.</p>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Available Stock</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {inventoryProducts.map((product) => {
                  const status = getStockStatus(product);
                  const stock = inventory[String(product.id)];

                  return (
                    <tr key={product.id}>
                      <td>
                        <div className="admin-product-cell">
                          <img src={product.image} alt={product.title} />
                          <strong>{product.title}</strong>
                        </div>
                      </td>

                      <td>{product.category}</td>

                      <td>
                        <strong>
                          {Number.isInteger(stock) && stock >= 0
                            ? `${stock} units`
                            : "Not set"}
                        </strong>
                      </td>

                      <td>
                        <span
                          className={`admin-stock-badge ${status.className}`}
                        >
                          {status.label}
                        </span>
                      </td>

                      <td>
                        <button
                          type="button"
                          className="admin-icon-button"
                          onClick={() => openStockForm(product)}
                          aria-label={`Update stock for ${product.title}`}
                        >
                          <Pencil size={17} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selectedProduct && (
        <div
          className="admin-modal-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeStockForm();
            }
          }}
        >
          <section
            className="admin-product-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="stock-form-title"
          >
            <div className="admin-modal-heading">
              <div>
                <h2 id="stock-form-title">Update Stock</h2>
                <p>{selectedProduct.title}</p>
              </div>

              <button
                type="button"
                className="admin-icon-button"
                onClick={closeStockForm}
                aria-label="Close stock form"
              >
                <X size={20} />
              </button>
            </div>

            <form className="admin-product-form" onSubmit={handleStockUpdate}>
              <label>
                Available Quantity
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={quantity}
                  onChange={(event) => setQuantity(event.target.value)}
                  placeholder="Enter stock quantity"
                  required
                />
              </label>

              <p className="admin-stock-help">
                Products with 5 or fewer units will be marked as low stock. Zero
                units will be marked out of stock.
              </p>

              <div className="admin-form-actions">
                <button
                  type="button"
                  className="admin-secondary-button"
                  onClick={closeStockForm}
                >
                  Cancel
                </button>

                <button type="submit" className="admin-primary-button">
                  Save Stock
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
