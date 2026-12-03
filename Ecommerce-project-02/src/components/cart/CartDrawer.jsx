import { useEffect } from "react";

import { ArrowLeft, ShoppingBag, X } from "lucide-react";

import { useCart } from "../../context/CartContext";

import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

export default function CartDrawer() {
  const { cartItems, totalItems, isCartOpen, closeCart } = useCart();

  // Close drawer using the Escape key
  useEffect(() => {
    if (!isCartOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeCart();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  return (
    <div
      className="cart-drawer-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          closeCart();
        }
      }}
    >
      <aside
        className="cart-drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
      >
        {/* Drawer Header */}
        <div className="cart-drawer-header">
          <div>
            <div className="cart-drawer-title-row">
              <ShoppingBag size={21} />

              <h2 id="cart-drawer-title">Your Shopping Cart</h2>
            </div>

            <p>
              {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
            </p>
          </div>

          <button
            type="button"
            className="cart-close-button"
            onClick={closeCart}
            aria-label="Close shopping cart"
          >
            <X size={21} />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="cart-drawer-body">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">
                <ShoppingBag size={35} />
              </div>

              <h3>Your cart is empty</h3>

              <p>Looks like you haven't added anything to your cart yet.</p>

              <button
                type="button"
                className="empty-cart-button"
                onClick={closeCart}
              >
                <ArrowLeft size={16} />
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items-list">
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>

              <CartSummary />
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
