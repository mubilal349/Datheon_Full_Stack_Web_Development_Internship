import { useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { getOrders } from "../../utils/orderStorage";

export default function SalesChart() {
  const chartData = useMemo(() => {
    const orders = getOrders();
    const today = new Date();
    const days = [];

    // Prepare the last 7 days
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);

      const dayOrders = orders.filter((order) => {
        if (!order.createdAt || order.status === "cancelled") {
          return false;
        }

        const orderDate = new Date(order.createdAt);

        return (
          orderDate.getDate() === date.getDate() &&
          orderDate.getMonth() === date.getMonth() &&
          orderDate.getFullYear() === date.getFullYear()
        );
      });

      const sales = dayOrders.reduce(
        (total, order) => total + Number(order.totals?.total || 0),
        0,
      );

      days.push({
        day: date.toLocaleDateString("en-US", {
          weekday: "short",
        }),
        sales: Number(sales.toFixed(2)),
        orders: dayOrders.length,
      });
    }

    return days;
  }, []);

  const hasSales = chartData.some((item) => item.sales > 0);

  return (
    <section className="admin-panel sales-chart-panel">
      <div className="admin-panel-heading">
        <div>
          <span className="admin-eyebrow">PERFORMANCE</span>
          <h2>Sales Overview</h2>
          <p>Revenue generated over the last 7 days</p>
        </div>

        <span className="sales-chart-period">Last 7 Days</span>
      </div>

      {!hasSales ? (
        <div className="sales-chart-empty">
          <div className="sales-chart-empty-icon">📊</div>
          <h3>No sales data yet</h3>
          <p>
            Your sales chart will appear here when customers start placing
            orders.
          </p>
        </div>
      ) : (
        <div className="sales-chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart
              data={chartData}
              margin={{ top: 15, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#536b46" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#536b46" stopOpacity={0.02} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e9ede5"
              />

              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#879181", fontSize: 12 }}
                dy={10}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#879181", fontSize: 12 }}
                tickFormatter={(value) => `$${value}`}
                width={65}
              />

              <Tooltip
                formatter={(value, name) => [
                  name === "sales" ? `$${Number(value).toFixed(2)}` : value,
                  name === "sales" ? "Revenue" : "Orders",
                ]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #e9ede5",
                  boxShadow: "0 8px 25px rgba(38, 51, 38, 0.08)",
                }}
              />

              <Area
                type="monotone"
                dataKey="sales"
                stroke="#536b46"
                strokeWidth={3}
                fill="url(#salesGradient)"
                activeDot={{ r: 6, fill: "#536b46" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
