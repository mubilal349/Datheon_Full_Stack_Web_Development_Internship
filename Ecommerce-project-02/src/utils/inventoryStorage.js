const INVENTORY_STORAGE_KEY = "nova-market-inventory-v1";

export function getInventory() {
  try {
    const stored = localStorage.getItem(INVENTORY_STORAGE_KEY);

    if (!stored) return {};

    const inventory = JSON.parse(stored);

    return inventory &&
      typeof inventory === "object" &&
      !Array.isArray(inventory)
      ? inventory
      : {};
  } catch (error) {
    console.error("Unable to load inventory:", error);
    return {};
  }
}

export function getProductStock(productId) {
  const inventory = getInventory();
  const value = inventory[String(productId)];

  return Number.isInteger(value) && value >= 0 ? value : null;
}

export function updateProductStock(productId, quantity) {
  const stock = Number(quantity);

  if (!Number.isInteger(stock) || stock < 0) {
    return false;
  }

  try {
    const inventory = getInventory();

    inventory[String(productId)] = stock;

    localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(inventory));

    window.dispatchEvent(new Event("nova-inventory-updated"));

    return true;
  } catch (error) {
    console.error("Unable to update inventory:", error);
    return false;
  }
}

export function removeProductStock(productId) {
  try {
    const inventory = getInventory();

    delete inventory[String(productId)];

    localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(inventory));

    window.dispatchEvent(new Event("nova-inventory-updated"));

    return true;
  } catch (error) {
    console.error("Unable to remove inventory:", error);
    return false;
  }
}
