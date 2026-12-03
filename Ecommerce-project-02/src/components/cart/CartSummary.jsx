import { ArrowRight, ShoppingBag } from "lucide-react";

import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../utils/formatCurrency";

export default function CartSummary() {
  const { totalItems, subtotal, closeCart } = useCart();

  return (
    <div className="cart-summary">
      <div className="cart-summary-heading">
        <h3>Order Summary</h3>

        <span>{totalItems} items</span>
      </div>

      <div className="cart-summary-row">
        <span>Subtotal</span>

        <strong>{formatCurrency(subtotal)}</strong>
      </div>

      <div className="cart-summary-note">
        Shipping and applicable taxes will be calculated during checkout.
      </div>

      <div className="cart-summary-total">
        <span>Cart Total</span>

        <strong>{formatCurrency(subtotal)}</strong>
      </div>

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
