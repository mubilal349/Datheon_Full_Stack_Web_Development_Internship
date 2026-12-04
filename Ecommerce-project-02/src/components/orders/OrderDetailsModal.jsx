import { useEffect } from "react";

import {
  X,
  Package,
  MapPin,
  CalendarDays,
  CreditCard,
  Printer,
  CheckCircle2,
  Circle,
  XCircle,
} from "lucide-react";

import { formatCurrency } from "../../utils/formatCurrency";

import { generateOrderInvoice } from "../../utils/generateOrderInvoice";

const ORDER_STEPS = [
  {
    label: "Order Placed",
    description: "Your order was successfully recorded.",
  },
  {
    label: "Processing",
    description: "Your order is being prepared.",
  },
  {
    label: "Shipped",
    description: "Your order has been dispatched.",
  },
  {
    label: "Delivered",
    description: "Your order has been delivered.",
  },
];

const STATUS_INDEX = {
  confirmed: 0,
  processing: 1,
  shipped: 2,
  delivered: 3,
};

function getStatusLabel(status) {
  if (status === "cancelled") return "Cancelled";

  return (
    {
      confirmed: "Order Confirmed",
      processing: "Processing",
      shipped: "Shipped",
      delivered: "Delivered",
    }[status] || "Order Confirmed"
  );
}

export default function OrderDetailsModal({ order, onClose, onCancel }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!order) return null;

  const currentStep = STATUS_INDEX[order.status] ?? 0;

  const createdDate = new Date(order.createdAt);

  const formattedDate = Number.isNaN(createdDate.getTime())
    ? "—"
    : createdDate.toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      });

  const canCancel = order.status === "confirmed";

  return (
    <div
      className="order-details-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="order-details-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-details-title"
      >
        {/* HEADER */}
        <header className="order-details-header">
          <div>
            <span className="order-details-eyebrow">ORDER INFORMATION</span>

            <h2 id="order-details-title">Order Details</h2>

            <span className="order-details-id">{order.id}</span>
          </div>

          <button
            type="button"
            className="order-details-close"
            onClick={onClose}
            aria-label="Close order details"
          >
            <X size={20} />
          </button>
        </header>

        <div className="order-details-content">
          {/* ORDER STATUS */}
          <section className="order-detail-section">
            <div className="order-detail-heading">
              <Package size={18} />
              <h3>Order Status</h3>

              <span className={`order-status status-${order.status}`}>
                {getStatusLabel(order.status)}
              </span>
            </div>

            {order.status === "cancelled" ? (
              <div className="cancelled-order-notice">
                <XCircle size={23} />

                <div>
                  <strong>This order has been cancelled.</strong>
                  <p>
                    {order.cancelledAt
                      ? `Cancelled on ${new Date(order.cancelledAt).toLocaleDateString()}`
                      : "No further demo order progress is available."}
                  </p>
                </div>
              </div>
            ) : (
              <div className="order-timeline">
                {ORDER_STEPS.map((step, index) => {
                  const completed = index <= currentStep;

                  const isCurrent = index === currentStep;

                  return (
                    <div
                      className={`order-timeline-step ${
                        completed ? "completed" : ""
                      } ${isCurrent ? "current" : ""}`}
                      key={step.label}
                    >
                      <div className="timeline-marker">
                        {completed ? (
                          <CheckCircle2 size={19} />
                        ) : (
                          <Circle size={19} />
                        )}
                      </div>

                      <div className="timeline-content">
                        <strong>{step.label}</strong>
                        <span>
                          {step.description}
                          {isCurrent && " Current status"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* ORDER DATE */}
          <section className="order-detail-section">
            <div className="order-detail-heading">
              <CalendarDays size={18} />
              <h3>Order Date</h3>
            </div>

            <p className="order-detail-text">{formattedDate}</p>
          </section>

          {/* DELIVERY ADDRESS */}
          <section className="order-detail-section">
            <div className="order-detail-heading">
              <MapPin size={18} />
              <h3>Delivery Address</h3>
            </div>

            <div className="order-address">
              <strong>{order.customer?.fullName}</strong>
              <span>{order.customer?.address}</span>
              <span>
                {order.customer?.city}, {order.customer?.postalCode}
              </span>
              <span>{order.customer?.phone}</span>
              <span>{order.customer?.email}</span>
            </div>
          </section>

          {/* PRODUCTS */}
          <section className="order-detail-section">
            <div className="order-detail-heading">
              <Package size={18} />
              <h3>Ordered Products</h3>
            </div>

            <div className="order-detail-products">
              {order.items.map((item) => (
                <div className="order-detail-product" key={item.id}>
                  <img src={item.image} alt={item.title} />

                  <div>
                    <strong>{item.title}</strong>
                    <span>Quantity: {item.quantity}</span>
                  </div>

                  <strong>{formatCurrency(item.itemTotal)}</strong>
                </div>
              ))}
            </div>
          </section>

          {/* PAYMENT */}
          <section className="order-detail-section">
            <div className="order-detail-heading">
              <CreditCard size={18} />
              <h3>Payment Information</h3>
            </div>

            <div className="order-payment-row">
              <span>Payment Method</span>
              <strong>{order.paymentMethod}</strong>
            </div>

            <div className="order-payment-row">
              <span>Payment Status</span>
              <strong>{order.paymentStatus}</strong>
            </div>
          </section>

          {/* PRICE BREAKDOWN */}
          <section className="order-detail-section">
            <div className="order-detail-heading">
              <Package size={18} />
              <h3>Order Summary</h3>
            </div>

            <div className="order-price-row">
              <span>Subtotal</span>
              <strong>{formatCurrency(order.totals?.subtotal || 0)}</strong>
            </div>

            <div className="order-price-row">
              <span>Tax</span>
              <strong>{formatCurrency(order.totals?.tax || 0)}</strong>
            </div>

            <div className="order-price-row">
              <span>Shipping</span>
              <strong>
                {order.totals?.shipping === 0
                  ? "FREE"
                  : formatCurrency(order.totals?.shipping || 0)}
              </strong>
            </div>

            <div className="order-price-total">
              <span>Grand Total</span>
              <strong>{formatCurrency(order.totals?.total || 0)}</strong>
            </div>
          </section>
        </div>

        {/* ACTIONS */}
        <footer className="order-details-footer">
          {canCancel && (
            <button
              type="button"
              className="cancel-order-button"
              onClick={() => onCancel(order)}
            >
              <XCircle size={16} />
              Cancel Order
            </button>
          )}

          <button
            type="button"
            className="order-invoice-button"
            onClick={() => generateOrderInvoice(order)}
          >
            <Printer size={16} />
            Print Invoice
          </button>

          <button
            type="button"
            className="order-details-done"
            onClick={onClose}
          >
            Close
          </button>
        </footer>
      </section>
    </div>
  );
}
