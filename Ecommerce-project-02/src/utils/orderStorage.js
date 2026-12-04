const ORDERS_STORAGE_KEY = "nova-market-orders-v1";

const ALLOWED_STATUSES = [
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

// Load saved orders
export function getOrders() {
  try {
    const storedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);

    if (!storedOrders) return [];

    const orders = JSON.parse(storedOrders);

    if (!Array.isArray(orders)) return [];

    return orders.filter(
      (order) =>
        order && typeof order.id === "string" && Array.isArray(order.items),
    );
  } catch (error) {
    console.error("Unable to load orders:", error);
    return [];
  }
}

// Save a new order
export function saveOrder(order) {
  try {
    if (!order || typeof order.id !== "string" || !Array.isArray(order.items)) {
      return false;
    }

    const existingOrders = getOrders();

    const updatedOrders = [
      order,
      ...existingOrders.filter(
        (existingOrder) => existingOrder.id !== order.id,
      ),
    ];

    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updatedOrders));

    return true;
  } catch (error) {
    console.error("Unable to save order:", error);
    return false;
  }
}

// Get a specific order
export function getOrderById(orderId) {
  return getOrders().find((order) => order.id === orderId) || null;
}

// Update an existing order
export function updateOrder(orderId, updates) {
  try {
    const orders = getOrders();

    const existingOrder = orders.find((order) => order.id === orderId);

    if (!existingOrder) return false;

    if (updates.status && !ALLOWED_STATUSES.includes(updates.status)) {
      return false;
    }

    const updatedOrders = orders.map((order) =>
      order.id === orderId
        ? {
            ...order,
            ...updates,
            id: order.id,
            updatedAt: new Date().toISOString(),
          }
        : order,
    );

    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updatedOrders));

    return true;
  } catch (error) {
    console.error("Unable to update order:", error);
    return false;
  }
}

// Cancel an eligible demo order
export function cancelOrder(orderId) {
  const order = getOrderById(orderId);

  if (!order || order.status !== "confirmed") {
    return false;
  }

  return updateOrder(orderId, {
    status: "cancelled",
    cancelledAt: new Date().toISOString(),
  });
}
