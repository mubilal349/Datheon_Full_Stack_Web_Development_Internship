import { ArrowRight, ShoppingBag, CreditCard } from "lucide-react";

import { useCart } from "../../context/CartContext";

import { formatCurrency } from "../../utils/formatCurrency";

import {
  calculateCheckoutTotals,
  getTaxPercentage,
} from "../../utils/checkoutHelpers";

export default function CartSummary({ onCheckout }) {
  const { totalItems, subtotal, closeCart } = useCart();

  const totals = calculateCheckoutTotals(subtotal);

  return (
    <div className="cart-summary">
      <div className="cart-summary-heading">
        <h3>Order Summary</h3>
        <span>{totalItems} items</span>
      </div>

      <div className="cart-summary-row">
        <span>Subtotal</span>
        <strong>{formatCurrency(totals.subtotal)}</strong>
      </div>

      <div className="cart-summary-row">
        <span>Tax ({getTaxPercentage()}%)</span>
        <strong>{formatCurrency(totals.tax)}</strong>
      </div>

      <div className="cart-summary-row">
        <span>Shipping</span>

        <strong>
          {totals.shipping === 0 ? "FREE" : formatCurrency(totals.shipping)}
        </strong>
      </div>

      {/* FREE SHIPPING MESSAGE */}
      {totals.amountForFreeShipping > 0 && (
        <div className="free-shipping-message">
          Add {formatCurrency(totals.amountForFreeShipping)} more to qualify for
          free shipping.
        </div>
      )}

      {totals.freeShipping && (
        <div className="free-shipping-success">
          You have unlocked free shipping!
        </div>
      )}

      {/* GRAND TOTAL */}
      <div className="cart-summary-total">
        <span>Estimated Total</span>
        <strong>{formatCurrency(totals.total)}</strong>
      </div>

      {/* CHECKOUT */}
      <button
        type="button"
        className="checkout-button"
        onClick={onCheckout}
        disabled={totalItems === 0}
      >
        <CreditCard size={17} />
        Proceed to Checkout
        <ArrowRight size={17} />
      </button>

      {/* CONTINUE SHOPPING */}
      <button
        type="button"
        className="continue-shopping-button"
        onClick={closeCart}
      >
        Continue Shopping
        <ArrowRight size={17} />
      </button>

      <div className="cart-secure-note">
        <ShoppingBag size={14} />
        Your cart is saved automatically.
      </div>
    </div>
  );
}
