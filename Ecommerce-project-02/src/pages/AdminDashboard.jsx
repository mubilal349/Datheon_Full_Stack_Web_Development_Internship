import { useEffect, useMemo, useState } from "react";
import {
  DollarSign,
  ShoppingCart,
  Package,
  Clock3,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import AdminSidebar from "../components/admin/AdminSidebar";
import AdminHeader from "../components/admin/AdminHeader";
import StatCard from "../components/admin/StatCard";
import { useAdmin } from "../context/AdminContext";
import { getOrders } from "../utils/orderStorage";
import SalesChart from "../components/admin/SalesChart";

export default function AdminDashboard() {
  const { isAdminLoggedIn } = useAdmin();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!isAdminLoggedIn) {
      navigate("/admin/login", { replace: true });
    }
  }, [isAdminLoggedIn, navigate]);

  useEffect(() => {
    setOrders(getOrders());
  }, []);

  const dashboardData = useMemo(() => {
    const activeOrders = orders.filter((order) => order.status !== "cancelled");

    const pendingOrders = orders.filter((order) =>
      ["confirmed", "processing"].includes(order.status),
    );

    const totalRevenue = activeOrders.reduce(
      (sum, order) => sum + Number(order.totals?.total || 0),
      0,
    );

    const totalProducts = new Set(
      orders.flatMap((order) => (order.items || []).map((item) => item.id)),
    ).size;

    return {
      totalRevenue,
      pendingOrders: pendingOrders.length,
      totalProducts,
    };
  }, [orders]);

  const currency = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(Number(amount) || 0);

  const getStatusClass = (status) => {
    const normalized = String(status || "pending").toLowerCase();
    return `status-${normalized}`;
  };

  const summaryItems = [
    {
      label: "Confirmed",
      status: "confirmed",
    },
    {
      label: "Processing",
      status: "processing",
    },
    {
      label: "Shipped",
      status: "shipped",
    },
    {
      label: "Delivered",
      status: "delivered",
    },
    {
      label: "Cancelled",
      status: "cancelled",
    },
  ];

  if (!isAdminLoggedIn) return null;

  return (
    <div className="admin-layout">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="admin-main">
        <AdminHeader onMenuClick={() => setSidebarOpen(true)} />

        <main className="admin-content">
          {/* WELCOME SECTION */}
          <section className="admin-welcome-section">
            <div className="admin-welcome-text">
              <p className="admin-eyebrow">STORE OVERVIEW</p>

              <h1>Dashboard</h1>

              <p>Here's what's happening with your NOVA MARKET store.</p>
            </div>

            <div className="admin-date">
              <span>Today's Date</span>
              <strong>
                {new Intl.DateTimeFormat("en-US", {
                  dateStyle: "medium",
                }).format(new Date())}
              </strong>
            </div>
          </section>

          {/* STATISTICS */}
          <section className="admin-stats-grid">
            <StatCard
              title="Total Revenue"
              value={currency(dashboardData.totalRevenue)}
              description="From non-cancelled orders"
              icon={DollarSign}
            />

            <StatCard
              title="Total Orders"
              value={orders.length}
              description="All recorded orders"
              icon={ShoppingCart}
            />

            <StatCard
              title="Products Ordered"
              value={dashboardData.totalProducts}
              description="Unique products in orders"
              icon={Package}
            />

            <StatCard
              title="Pending Orders"
              value={dashboardData.pendingOrders}
              description="Awaiting further processing"
              icon={Clock3}
            />
          </section>

          {/* ORDERS AND SUMMARY */}
          <section className="admin-overview-grid">
            {/* RECENT ORDERS */}
            <div className="admin-panel admin-recent-orders">
              <div className="admin-panel-heading">
                <div>
                  <h2>Recent Orders</h2>
                  <p>Latest customer purchases</p>
                </div>

                <button
                  type="button"
                  className="admin-panel-link"
                  onClick={() => navigate("/admin/orders")}
                >
                  View all
                  <ArrowUpRight size={16} />
                </button>
              </div>

              {orders.length === 0 ? (
                <div className="admin-empty-state">
                  <ShoppingCart size={32} />
                  <h3>No orders yet</h3>
                  <p>Customer orders will appear here.</p>
                </div>
              ) : (
                <div className="admin-table-wrapper">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {[...orders]
                        .reverse()
                        .slice(0, 6)
                        .map((order, index) => (
                          <tr key={order.id || index}>
                            <td>
                              <strong>
                                #{String(order.id || index + 1).slice(-8)}
                              </strong>
                            </td>

                            <td>{order.customer?.fullName || "Customer"}</td>

                            <td>
                              {order.createdAt
                                ? new Date(order.createdAt).toLocaleDateString()
                                : "—"}
                            </td>

                            <td>
                              <strong>{currency(order.totals?.total)}</strong>
                            </td>

                            <td>
                              <span
                                className={`admin-status ${getStatusClass(
                                  order.status,
                                )}`}
                              >
                                {order.status || "Pending"}
                              </span>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* STORE SUMMARY */}
            <div className="admin-panel admin-quick-summary">
              <div className="admin-panel-heading">
                <div>
                  <h2>Store Summary</h2>
                  <p>Current order status</p>
                </div>

                <div className="admin-summary-icon">
                  <TrendingUp size={21} />
                </div>
              </div>

              <div className="admin-summary-list">
                {summaryItems.map((item) => {
                  const count = orders.filter(
                    (order) => order.status === item.status,
                  ).length;

                  return (
                    <div className="admin-summary-row" key={item.status}>
                      <div className="admin-summary-label">
                        <span className={`admin-summary-dot ${item.status}`} />
                        <span>{item.label}</span>
                      </div>

                      <strong>{count}</strong>
                    </div>
                  );
                })}
              </div>
            </div>

            <SalesChart />
          </section>

          {/* DEMO NOTICE */}
          <div className="admin-demo-notice">
            Dashboard figures are calculated from orders stored in this browser.
            Product count currently reflects unique products appearing in
            orders, not the complete store catalog.
          </div>
        </main>
      </div>
    </div>
  );
}
