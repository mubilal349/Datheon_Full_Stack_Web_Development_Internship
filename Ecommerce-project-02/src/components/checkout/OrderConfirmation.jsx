import {
  CheckCircle2,
  Package,
  MapPin,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

import { formatCurrency } from "../../utils/formatCurrency";

export default function OrderConfirmation({ order, onContinueShopping }) {
  if (!order) return null;

  const orderDate = new Date(order.createdAt);

  const formattedDate = Number.isNaN(orderDate.getTime())
    ? "Recently placed"
    : orderDate.toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      });

  return (
    <div className="order-confirmation-overlay">
      <section
        className="order-confirmation-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmation-title"
      >
        {/* SUCCESS ICON */}
        <div className="order-success-icon">
          <CheckCircle2 size={48} />
        </div>

        <span className="order-success-label">ORDER CONFIRMED</span>

        <h2 id="confirmation-title">Thank you for your order!</h2>

        <p className="order-confirmation-description">
          Your demo order has been successfully placed. Here are your order
          details.
        </p>

        {/* ORDER NUMBER */}
        <div className="order-number-box">
          <span>ORDER NUMBER</span>
          <strong>{order.id}</strong>
        </div>

        {/* ORDER DETAILS */}
        <div className="order-confirmation-details">
          <div>
            <CalendarDays size={17} />

            <span>
              <small>Order Date</small>
              <strong>{formattedDate}</strong>
            </span>
          </div>

          <div>
            <Package size={17} />

            <span>
              <small>Items Ordered</small>
              <strong>
                {order.items.reduce((total, item) => total + item.quantity, 0)}{" "}
                items
              </strong>
            </span>
          </div>

          <div>
            <MapPin size={17} />

            <span>
              <small>Delivery Address</small>

              <strong>
                {order.customer.address}, {order.customer.city},{" "}
                {order.customer.postalCode}
              </strong>
            </span>
          </div>
        </div>

        {/* PRODUCT SUMMARY */}
        <div className="order-confirmation-products">
          <h3>Order Items</h3>

          {order.items.map((item) => (
            <div className="order-confirmation-item" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div>
                <strong>{item.title}</strong>
                <span>Quantity: {item.quantity}</span>
              </div>

              <strong>{formatCurrency(item.itemTotal)}</strong>
            </div>
          ))}
        </div>

        {/* FINAL TOTAL */}
        <div className="order-confirmation-total">
          <span>Total Paid / Payable</span>
          <strong>{formatCurrency(order.totals.total)}</strong>
        </div>

        <div className="order-payment-info">
          <span>Payment Method</span>
          <strong>{order.paymentMethod}</strong>
          <small>{order.paymentStatus}</small>
        </div>

        <button
          type="button"
          className="order-continue-button"
          onClick={onContinueShopping}
        >
          Continue Shopping
          <ArrowRight size={17} />
        </button>

        <p className="order-demo-note">
          This is a demonstration order. No real payment or shipping service has
          been initiated.
        </p>
      </section>
    </div>
  );
}
