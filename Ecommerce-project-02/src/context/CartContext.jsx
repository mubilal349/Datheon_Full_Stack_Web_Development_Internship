import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const CartContext = createContext(null);

const CART_STORAGE_KEY = "nova-market-cart-v1";

// ==========================================
// LOAD SAVED CART
// ==========================================

function getInitialCart() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!savedCart) return [];

    const parsedCart = JSON.parse(savedCart);

    if (!Array.isArray(parsedCart)) return [];

    return parsedCart.filter((item) => {
      return (
        item &&
        item.id !== undefined &&
        typeof item.title === "string" &&
        Number.isFinite(Number(item.price)) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
      );
    });
  } catch (error) {
    console.error("Unable to load shopping cart:", error);
    return [];
  }
}

// ==========================================
// CART PROVIDER
// ==========================================

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(getInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // ========================================
  // SAVE CART
  // ========================================

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.error("Unable to save shopping cart:", error);
    }
  }, [cartItems]);

  // ========================================
  // ADD PRODUCT
  // ========================================

  const addToCart = useCallback((product) => {
    if (
      !product ||
      product.id === undefined ||
      !Number.isFinite(Number(product.price))
    ) {
      return;
    }

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          quantity: 1,
        },
      ];
    });

    setIsCartOpen(true);
  }, []);

  // ========================================
  // REMOVE PRODUCT
  // ========================================

  const removeFromCart = useCallback((productId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId),
    );
  }, []);

  // ========================================
  // UPDATE QUANTITY
  // ========================================

  const updateQuantity = useCallback((productId, quantity) => {
    const normalizedQuantity = Math.max(1, Math.floor(Number(quantity) || 1));

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity: normalizedQuantity,
            }
          : item,
      ),
    );
  }, []);

  // ========================================
  // INCREASE QUANTITY
  // ========================================

  const increaseQuantity = useCallback((productId) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item,
      ),
    );
  }, []);

  // ========================================
  // DECREASE QUANTITY
  // ========================================

  const decreaseQuantity = useCallback((productId) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity: Math.max(1, item.quantity - 1),
            }
          : item,
      ),
    );
  }, []);

  // ========================================
  // CLEAR CART
  // ========================================

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // ========================================
  // CART DRAWER CONTROLS
  // ========================================

  const openCart = useCallback(() => {
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  // ========================================
  // CART CALCULATIONS
  // ========================================

  const totalItems = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  );

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + Number(item.price) * item.quantity,
        0,
      ),
    [cartItems],
  );

  const value = useMemo(
    () => ({
      cartItems,
      totalItems,
      subtotal,
      isCartOpen,

      addToCart,
      removeFromCart,
      updateQuantity,
      increaseQuantity,
      decreaseQuantity,
      clearCart,

      openCart,
      closeCart,
    }),
    [
      cartItems,
      totalItems,
      subtotal,
      isCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      increaseQuantity,
      decreaseQuantity,
      clearCart,
      openCart,
      closeCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// ==========================================
// CUSTOM CART HOOK
// ==========================================

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider.");
  }

  return context;
}
