import { useEffect, useState } from "react";

import { ArrowLeft, ShoppingBag, X } from "lucide-react";

import { useCart } from "../../context/CartContext";

import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

import CheckoutModal from "../checkout/CheckoutModal";
import OrderConfirmation from "../checkout/OrderConfirmation";

export default function CartDrawer({ onViewOrders }) {
  const { cartItems, totalItems, isCartOpen, closeCart, clearCart } = useCart();

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  // Lock background scrolling while overlays are active.
  useEffect(() => {
    const shouldLock = isCartOpen || checkoutOpen || Boolean(placedOrder);

    if (!shouldLock) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isCartOpen, checkoutOpen, placedOrder]);

  // Escape closes the drawer only when checkout is not open.
  useEffect(() => {
    if (!isCartOpen || checkoutOpen || placedOrder) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeCart();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCartOpen, checkoutOpen, placedOrder, closeCart]);

  // Successful order callback.
  function handleOrderPlaced(order) {
    clearCart();
    setCheckoutOpen(false);
    closeCart();
    setPlacedOrder(order);
  }

  // Finish confirmation and return to storefront.
  function handleContinueShopping() {
    setPlacedOrder(null);
  }
  // handleViewOrders
  function handleViewOrders() {
    setPlacedOrder(null);
    onViewOrders?.();
  }

  return (
    <>
      {/* ==================================
          SHOPPING CART DRAWER
      ================================== */}

      {isCartOpen && (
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
                  {totalItems} {totalItems === 1 ? "item" : "items"} in your
                  cart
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

                  <CartSummary onCheckout={() => setCheckoutOpen(true)} />
                </>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* ==================================
          CHECKOUT MODAL
      ================================== */}

      {checkoutOpen && (
        <CheckoutModal
          onClose={() => setCheckoutOpen(false)}
          onOrderPlaced={handleOrderPlaced}
        />
      )}

      {/* ==================================
          ORDER CONFIRMATION
      ================================== */}

      {placedOrder && (
        <OrderConfirmation
          order={placedOrder}
          onContinueShopping={handleContinueShopping}
          onViewOrders={handleViewOrders}
        />
      )}
    </>
  );
}
