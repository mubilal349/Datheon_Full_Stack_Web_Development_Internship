import { useMemo, useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Package,
  PackageCheck,
  Search,
  ShoppingBag,
  FileText,
  Eye,
  XCircle,
} from "lucide-react";

import { getOrders, getOrderById, cancelOrder } from "../../utils/orderStorage";

import { formatCurrency } from "../../utils/formatCurrency";
import { formatDate } from "../../utils/dateUtils";

import OrderDetailsModal from "./OrderDetailsModal";

function getStatusLabel(status) {
  const labels = {
    confirmed: "Order Confirmed",
    processing: "Processing",
    shipped: "Shipped",
    delivered: "Delivered",
    cancelled: "Cancelled",
  };

  return labels[status] || "Order Confirmed";
}

function getItemCount(order) {
  return order.items.reduce((total, item) => total + item.quantity, 0);
}

export default function OrderHistory({ onBackToShop }) {
  const [orders, setOrders] = useState(getOrders);

  const [selectedOrder, setSelectedOrder] = useState(null);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("all");

  // ========================================
  // ORDER STATISTICS
  // ========================================

  const statistics = useMemo(() => {
    return {
      total: orders.length,

      confirmed: orders.filter((order) => order.status === "confirmed").length,

      cancelled: orders.filter((order) => order.status === "cancelled").length,

      totalSpent: orders
        .filter((order) => order.status !== "cancelled")
        .reduce((total, order) => total + Number(order.totals?.total || 0), 0),
    };
  }, [orders]);

  // ========================================
  // FILTER AND SEARCH ORDERS
  // ========================================

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...orders]
      .filter((order) => {
        const matchesStatus =
          statusFilter === "all" || order.status === statusFilter;

        const searchableProducts = order.items
          .map((item) => item.title)
          .join(" ")
          .toLowerCase();

        const matchesSearch =
          !query ||
          order.id.toLowerCase().includes(query) ||
          order.customer?.fullName?.toLowerCase().includes(query) ||
          searchableProducts.includes(query);

        return matchesStatus && matchesSearch;
      })
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  }, [orders, search, statusFilter]);

  // ========================================
  // OPEN ORDER DETAILS
  // ========================================

  function handleViewDetails(order) {
    setSelectedOrder(order);
  }

  // ========================================
  // CANCEL ORDER
  // ========================================

  function handleCancelOrder(order) {
    const confirmed = window.confirm(
      `Are you sure you want to cancel order ${order.id}?`,
    );

    if (!confirmed) return;

    const success = cancelOrder(order.id);

    if (!success) {
      window.alert(
        "Unable to cancel this order. It may no longer be eligible for cancellation.",
      );
      return;
    }

    const updatedOrders = getOrders();

    setOrders(updatedOrders);

    setSelectedOrder(getOrderById(order.id));
  }

  const filters = [
    { label: "All Orders", value: "all" },
    { label: "Confirmed", value: "confirmed" },
    { label: "Cancelled", value: "cancelled" },
    { label: "Processing", value: "processing" },
    { label: "Shipped", value: "shipped" },
    { label: "Delivered", value: "delivered" },
  ];

  // ========================================
  // EMPTY ORDER HISTORY
  // ========================================

  if (orders.length === 0) {
    return (
      <section className="orders-page">
        <div className="orders-page-heading">
          <div>
            <p className="orders-eyebrow">CUSTOMER ACCOUNT</p>
            <h1>My Orders</h1>
            <p>View and manage your shopping history.</p>
          </div>
        </div>

        <div className="orders-empty-page">
          <div className="orders-empty-icon">
            <ShoppingBag size={39} />
          </div>

          <h2>No orders yet</h2>

          <p>
            Your shopping journey starts here. Browse the collection and place
            your first order.
          </p>

          <button
            type="button"
            className="orders-back-shop-button"
            onClick={onBackToShop}
          >
            <ArrowLeft size={17} />
            Explore Products
          </button>
        </div>

        <div className="orders-demo-note">
          <PackageCheck size={16} />
          Orders placed in this browser will appear here.
        </div>
      </section>
    );
  }

  // ========================================
  // MAIN ORDER HISTORY
  // ========================================

  return (
    <>
      <section className="orders-page">
        {/* PAGE HEADING */}
        <div className="orders-page-heading">
          <div>
            <p className="orders-eyebrow">CUSTOMER ACCOUNT</p>

            <h1>My Orders</h1>

            <p>Track your orders and view your purchase history.</p>
          </div>

          <button
            type="button"
            className="orders-back-shop-button"
            onClick={onBackToShop}
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </button>
        </div>

        {/* STATISTICS */}
        <div className="orders-stats-grid">
          <article className="orders-stat-card">
            <div className="orders-stat-icon">
              <Package size={20} />
            </div>

            <span>Total Orders</span>
            <strong>{statistics.total}</strong>
          </article>

          <article className="orders-stat-card">
            <div className="orders-stat-icon confirmed">
              <PackageCheck size={20} />
            </div>

            <span>Confirmed Orders</span>
            <strong>{statistics.confirmed}</strong>
          </article>

          <article className="orders-stat-card">
            <div className="orders-stat-icon cancelled">
              <XCircle size={20} />
            </div>

            <span>Cancelled Orders</span>
            <strong>{statistics.cancelled}</strong>
          </article>

          <article className="orders-stat-card">
            <div className="orders-stat-icon spending">
              <ShoppingBag size={20} />
            </div>

            <span>Non-cancelled Order Total</span>
            <strong>{formatCurrency(statistics.totalSpent)}</strong>
          </article>
        </div>

        {/* ORDER LIST PANEL */}
        <div className="orders-panel">
          <div className="orders-panel-heading">
            <div>
              <h2>Order History</h2>
              <p>All orders placed through this browser.</p>
            </div>

            <span className="orders-record-count">
              {filteredOrders.length} orders
            </span>
          </div>

          {/* SEARCH */}
          <div className="orders-search">
            <Search size={18} />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search order number or product..."
              aria-label="Search orders"
            />
          </div>

          {/* FILTERS */}
          <div className="orders-filter-tabs">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter.value}
                className={statusFilter === filter.value ? "active" : ""}
                onClick={() => setStatusFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* ORDER CARDS */}
          <div className="orders-list">
            {filteredOrders.length === 0 ? (
              <div className="orders-no-results">
                <Search size={30} />

                <h3>No matching orders</h3>

                <p>Try a different search term or status filter.</p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("all");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              filteredOrders.map((order) => (
                <article className="order-history-card" key={order.id}>
                  <div className="order-history-card-header">
                    <div className="order-history-number">
                      <div className="order-history-icon">
                        <Package size={19} />
                      </div>

                      <div>
                        <strong>{order.id}</strong>

                        <span>Placed on {formatDate(order.createdAt)}</span>
                      </div>
                    </div>

                    <span className={`order-status status-${order.status}`}>
                      {getStatusLabel(order.status)}
                    </span>
                  </div>

                  <div className="order-history-card-content">
                    {/* PRODUCTS PREVIEW */}
                    <div className="order-history-products">
                      {order.items.slice(0, 3).map((item) => (
                        <div
                          className="order-history-product-image"
                          key={item.id}
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            title={item.title}
                          />

                          <span>{item.quantity}</span>
                        </div>
                      ))}

                      {order.items.length > 3 && (
                        <div className="order-extra-count">
                          +{order.items.length - 3}
                        </div>
                      )}
                    </div>

                    {/* ORDER INFORMATION */}
                    <div className="order-history-meta">
                      <div>
                        <span>Items</span>
                        <strong>{getItemCount(order)}</strong>
                      </div>

                      <div>
                        <span>Payment</span>
                        <strong>{order.paymentMethod}</strong>
                      </div>

                      <div>
                        <span>Total Amount</span>
                        <strong className="order-history-total">
                          {formatCurrency(order.totals?.total || 0)}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* ORDER ACTIONS */}
                  <div className="order-history-card-footer">
                    <span className="order-history-payment-status">
                      {order.paymentStatus}
                    </span>

                    <button
                      type="button"
                      className="view-order-button"
                      onClick={() => handleViewDetails(order)}
                    >
                      <Eye size={16} />
                      View Details
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>

        {/* STORAGE NOTE */}
        <div className="orders-demo-note">
          <PackageCheck size={16} />
          Your demo orders are saved in this browser's LocalStorage.
        </div>
      </section>

      {/* ORDER DETAILS MODAL */}
      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onCancel={handleCancelOrder}
        />
      )}
    </>
  );
}
