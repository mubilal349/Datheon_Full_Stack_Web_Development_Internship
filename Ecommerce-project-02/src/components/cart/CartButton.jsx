import { ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function CartButton() {
  const { totalItems, openCart } = useCart();

  return (
    <button
      type="button"
      className="cart-button"
      onClick={openCart}
      aria-label={`Open shopping cart, ${totalItems} items`}
      title="Shopping cart"
    >
      <ShoppingBag size={19} />

      <span className="cart-button-text">Cart</span>

      {totalItems > 0 && (
        <span className="cart-count-badge">
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </button>
  );
}
