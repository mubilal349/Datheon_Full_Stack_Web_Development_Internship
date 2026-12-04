import { useEffect, useState } from "react";

import {
  X,
  MapPin,
  CreditCard,
  Wallet,
  PackageCheck,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";

import { useCart } from "../../context/CartContext";

import { formatCurrency } from "../../utils/formatCurrency";

import {
  calculateCheckoutTotals,
  getTaxPercentage,
} from "../../utils/checkoutHelpers";

import { saveOrder } from "../../utils/orderStorage";

export default function CheckoutModal({ onClose, onOrderPlaced }) {
  const { cartItems, subtotal } = useCart();

  const totals = calculateCheckoutTotals(subtotal);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    paymentMethod: "cod",
  });

  const [error, setError] = useState("");

  // Close checkout using Escape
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

  // Handle form changes
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  // Place order
  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (cartItems.length === 0) {
      setError("Your shopping cart is empty.");
      return;
    }

    const now = new Date();

    const order = {
      id: `NOVA-${now.getTime()}`,
      createdAt: now.toISOString(),
      status: "confirmed",

      paymentMethod:
        formData.paymentMethod === "cod" ? "Cash on Delivery" : "Demo Payment",

      paymentStatus:
        formData.paymentMethod === "cod"
          ? "Pending"
          : "Simulated - Not Charged",

      customer: {
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        city: formData.city.trim(),
        postalCode: formData.postalCode.trim(),
      },

      items: cartItems.map((item) => ({
        id: item.id,
        title: item.title,
        image: item.image,
        category: item.category,
        price: Number(item.price),
        quantity: item.quantity,
        itemTotal: Number((Number(item.price) * item.quantity).toFixed(2)),
      })),

      totals: {
        subtotal: totals.subtotal,
        tax: totals.tax,
        shipping: totals.shipping,
        total: totals.total,
      },
    };

    const saved = saveOrder(order);

    if (!saved) {
      setError(
        "Unable to save your order. Please check your browser storage and try again.",
      );
      return;
    }

    onOrderPlaced(order);
  }

  return (
    <div
      className="checkout-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="checkout-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
      >
        {/* HEADER */}
        <div className="checkout-header">
          <div>
            <span className="checkout-eyebrow">NOVA MARKET</span>

            <h2 id="checkout-title">Complete Your Order</h2>

            <p>Enter your delivery details and review your order.</p>
          </div>

          <button
            type="button"
            className="checkout-close-button"
            onClick={onClose}
            aria-label="Close checkout"
          >
            <X size={21} />
          </button>
        </div>

        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="checkout-content">
            {/* DELIVERY INFORMATION */}
            <section className="checkout-form-section">
              <div className="checkout-section-heading">
                <div className="checkout-section-icon">
                  <MapPin size={19} />
                </div>

                <div>
                  <h3>Delivery Information</h3>
                  <p>Where should we deliver your order?</p>
                </div>
              </div>

              <div className="checkout-fields">
                <div className="checkout-field full-width">
                  <label htmlFor="checkout-name">Full Name *</label>

                  <input
                    id="checkout-name"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    maxLength={80}
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="checkout-email">Email Address *</label>

                  <input
                    id="checkout-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="checkout-phone">Phone Number *</label>

                  <input
                    id="checkout-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 234 567 8900"
                    autoComplete="tel"
                    pattern="[0-9+\-\s()]{7,20}"
                    title="Enter a valid phone number."
                    maxLength={20}
                    required
                  />
                </div>

                <div className="checkout-field full-width">
                  <label htmlFor="checkout-address">Street Address *</label>

                  <input
                    id="checkout-address"
                    name="address"
                    type="text"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House number, street and area"
                    autoComplete="street-address"
                    maxLength={150}
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="checkout-city">City *</label>

                  <input
                    id="checkout-city"
                    name="city"
                    type="text"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter your city"
                    autoComplete="address-level2"
                    maxLength={60}
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="checkout-postal">Postal Code *</label>

                  <input
                    id="checkout-postal"
                    name="postalCode"
                    type="text"
                    value={formData.postalCode}
                    onChange={handleChange}
                    placeholder="Postal code"
                    autoComplete="postal-code"
                    maxLength={20}
                    required
                  />
                </div>
              </div>
            </section>

            {/* PAYMENT METHOD */}
            <section className="checkout-form-section">
              <div className="checkout-section-heading">
                <div className="checkout-section-icon">
                  <CreditCard size={19} />
                </div>

                <div>
                  <h3>Payment Method</h3>
                  <p>Select how you want to pay.</p>
                </div>
              </div>

              <div className="payment-method-options">
                <label
                  className={`payment-method-option ${
                    formData.paymentMethod === "cod" ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === "cod"}
                    onChange={handleChange}
                  />

                  <span className="payment-option-icon">
                    <Wallet size={20} />
                  </span>

                  <span className="payment-option-info">
                    <strong>Cash on Delivery</strong>
                    <small>Pay when your order arrives.</small>
                  </span>

                  <span className="payment-radio" />
                </label>

                <label
                  className={`payment-method-option ${
                    formData.paymentMethod === "demo" ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="demo"
                    checked={formData.paymentMethod === "demo"}
                    onChange={handleChange}
                  />

                  <span className="payment-option-icon">
                    <CreditCard size={20} />
                  </span>

                  <span className="payment-option-info">
                    <strong>Demo Payment</strong>
                    <small>Simulate successful payment. No real charge.</small>
                  </span>

                  <span className="payment-radio" />
                </label>
              </div>
            </section>

            {/* ORDER SUMMARY */}
            <section className="checkout-form-section checkout-order-section">
              <div className="checkout-section-heading">
                <div className="checkout-section-icon">
                  <ShoppingBag size={19} />
                </div>

                <div>
                  <h3>Order Summary</h3>
                  <p>{cartItems.length} different products</p>
                </div>
              </div>

              <div className="checkout-mini-items">
                {cartItems.map((item) => (
                  <div className="checkout-mini-item" key={item.id}>
                    <div className="checkout-mini-image">
                      <img src={item.image} alt={item.title} />
                      <span>{item.quantity}</span>
                    </div>

                    <div className="checkout-mini-details">
                      <strong>{item.title}</strong>
                      <span>{formatCurrency(item.price)} each</span>
                    </div>

                    <strong className="checkout-mini-price">
                      {formatCurrency(Number(item.price) * item.quantity)}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="checkout-price-breakdown">
                <div>
                  <span>Subtotal</span>
                  <strong>{formatCurrency(totals.subtotal)}</strong>
                </div>

                <div>
                  <span>Tax ({getTaxPercentage()}%)</span>
                  <strong>{formatCurrency(totals.tax)}</strong>
                </div>

                <div>
                  <span>Shipping</span>
                  <strong>
                    {totals.shipping === 0
                      ? "FREE"
                      : formatCurrency(totals.shipping)}
                  </strong>
                </div>

                <div className="checkout-grand-total">
                  <span>Total Amount</span>
                  <strong>{formatCurrency(totals.total)}</strong>
                </div>
              </div>
            </section>
          </div>

          {/* CHECKOUT ERROR */}
          {error && (
            <p className="checkout-error" role="alert">
              {error}
            </p>
          )}

          {/* FOOTER */}
          <div className="checkout-footer">
            <div className="checkout-security-note">
              <ShieldCheck size={16} />
              <span>Demo checkout · No real payment processing</span>
            </div>

            <div className="checkout-footer-actions">
              <button
                type="button"
                className="checkout-cancel-button"
                onClick={onClose}
              >
                Back to Cart
              </button>

              <button
                type="submit"
                className="place-order-button"
                disabled={cartItems.length === 0}
              >
                <PackageCheck size={17} />
                Place Order · {formatCurrency(totals.total)}
              </button>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}
