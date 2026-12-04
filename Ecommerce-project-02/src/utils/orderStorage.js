const ORDERS_STORAGE_KEY = "nova-market-orders-v1";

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

// Save a newly completed order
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

// Find an individual order
export function getOrderById(orderId) {
  return getOrders().find((order) => order.id === orderId) || null;
}
