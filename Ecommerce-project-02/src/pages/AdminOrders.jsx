import { useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAdmin } from "../context/AdminContext";
import { Search, ShoppingBag, Eye, X, RefreshCw } from "lucide-react";
import { getOrders, updateOrder } from "../utils/orderStorage";

import AdminBackButton from "../components/admin/AdminBackButton";

const ORDER_STATUSES = [
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

function formatDate(date) {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatPrice(value) {
  return `$${Number(value || 0).toFixed(2)}`;
}

export default function AdminOrders() {
  const { isAdminLoggedIn } = useAdmin();

  const [orders, setOrders] = useState(() => getOrders());
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);

  if (!isAdminLoggedIn) {
    return <Navigate to="/admin/login" replace />;
  }

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const query = search.toLowerCase().trim();

      const customerName = order.customer?.fullName || "";
      const orderId = order.id || "";

      const matchesSearch =
        orderId.toLowerCase().includes(query) ||
        customerName.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "all" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  function refreshOrders() {
    setOrders(getOrders());
  }

  function handleStatusChange(orderId, status) {
    const success = updateOrder(orderId, { status });

    if (!success) {
      alert("Unable to update this order.");
      return;
    }

    refreshOrders();

    setSelectedOrder((current) =>
      current?.id === orderId ? { ...current, status } : current,
    );
  }

  const totalRevenue = orders
    .filter((order) => order.status !== "cancelled")
    .reduce((total, order) => total + Number(order.totals?.total || 0), 0);

  const pendingOrders = orders.filter(
    (order) => order.status === "confirmed" || order.status === "processing",
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "delivered",
  ).length;

  return (
    <main className="admin-content">
      <AdminBackButton />

      <section className="admin-welcome-section">
        <div>
          <p className="admin-eyebrow">STORE MANAGEMENT</p>
          <h1>Orders</h1>
          <p>Manage customer orders and fulfillment status.</p>
        </div>

        <button
          type="button"
          className="admin-secondary-button"
          onClick={refreshOrders}
        >
          <RefreshCw size={17} />
          Refresh Orders
        </button>
      </section>

      <section className="admin-stats-grid">
        <article className="admin-stat-card">
          <span>Total Orders</span>
          <h2>{orders.length}</h2>
          <ShoppingBag size={22} />
        </article>

        <article className="admin-stat-card">
          <span>Pending Orders</span>
          <h2>{pendingOrders}</h2>
        </article>

        <article className="admin-stat-card">
          <span>Delivered Orders</span>
          <h2>{deliveredOrders}</h2>
        </article>

        <article className="admin-stat-card">
          <span>Order Revenue</span>
          <h2>{formatPrice(totalRevenue)}</h2>
        </article>
      </section>

      <section className="admin-panel admin-products-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>All Orders</h2>
            <p>{filteredOrders.length} orders found</p>
          </div>

          <div className="admin-order-filters">
            <div className="admin-header-search">
              <Search size={18} />
              <input
                type="search"
                placeholder="Search order or customer..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter orders by status"
            >
              <option value="all">All Statuses</option>
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="admin-empty-state">
            <ShoppingBag size={34} />
            <h3>No orders found</h3>
            <p>Orders placed through your store will appear here.</p>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <strong>{order.id}</strong>
                    </td>

                    <td>{order.customer?.fullName || "Guest"}</td>

                    <td>{formatDate(order.createdAt)}</td>

                    <td>{order.items?.length || 0}</td>

                    <td>
                      <strong>{formatPrice(order.totals?.total)}</strong>
                    </td>

                    <td>
                      <select
                        className="admin-status-select"
                        value={order.status || "confirmed"}
                        onChange={(event) =>
                          handleStatusChange(order.id, event.target.value)
                        }
                        aria-label={`Update status for order ${order.id}`}
                      >
                        {ORDER_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="admin-icon-button"
                        onClick={() => setSelectedOrder(order)}
                        aria-label={`View order ${order.id}`}
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selectedOrder && (
        <div
          className="admin-modal-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedOrder(null);
            }
          }}
        >
          <section
            className="admin-product-modal admin-order-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-details-title"
          >
            <div className="admin-modal-heading">
              <div>
                <h2 id="order-details-title">Order Details</h2>
                <p>{selectedOrder.id}</p>
              </div>

              <button
                type="button"
                className="admin-icon-button"
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="admin-order-details">
              <div>
                <span>Customer</span>
                <strong>{selectedOrder.customer?.fullName || "Guest"}</strong>
              </div>

              <div>
                <span>Order Date</span>
                <strong>{formatDate(selectedOrder.createdAt)}</strong>
              </div>

              <div>
                <span>Order Status</span>
                <strong>{selectedOrder.status || "confirmed"}</strong>
              </div>

              <div>
                <span>Total Amount</span>
                <strong>{formatPrice(selectedOrder.totals?.total)}</strong>
              </div>
            </div>

            <h3>Ordered Products</h3>

            {selectedOrder.items?.length ? (
              <div className="admin-order-items">
                {selectedOrder.items.map((item, index) => (
                  <div
                    className="admin-order-item"
                    key={`${item.id || "item"}-${index}`}
                  >
                    <div>
                      <strong>
                        {item.title || item.name || `Product ${item.id}`}
                      </strong>
                      <span>Quantity: {item.quantity || 1}</span>
                    </div>

                    <strong>
                      {formatPrice(
                        Number(item.price || 0) * Number(item.quantity || 1),
                      )}
                    </strong>
                  </div>
                ))}
              </div>
            ) : (
              <p>No item details available.</p>
            )}

            <div className="admin-form-actions">
              <button
                type="button"
                className="admin-secondary-button"
                onClick={() => setSelectedOrder(null)}
              >
                Close
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
