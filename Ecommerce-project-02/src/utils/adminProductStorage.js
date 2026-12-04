const STORAGE_KEY = "nova-market-admin-products-v1";

function readStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return { added: [], updated: [], deleted: [] };
    }

    const data = JSON.parse(stored);

    return {
      added: Array.isArray(data.added) ? data.added : [],
      updated: Array.isArray(data.updated) ? data.updated : [],
      deleted: Array.isArray(data.deleted) ? data.deleted : [],
    };
  } catch (error) {
    console.error("Unable to read admin products:", error);
    return { added: [], updated: [], deleted: [] };
  }
}

function writeStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    window.dispatchEvent(new Event("nova-products-updated"));
  } catch (error) {
    console.error("Unable to save admin products:", error);
  }
}

export function mergeAdminProducts(apiProducts = []) {
  const data = readStorage();

  const deletedIds = new Set(data.deleted.map(String));

  const updatedMap = new Map(
    data.updated.map((product) => [String(product.id), product]),
  );

  // Merge API products with admin updates.
  const mergedApiProducts = apiProducts
    .filter((product) => !deletedIds.has(String(product.id)))
    .map((product) => ({
      ...product,
      ...(updatedMap.get(String(product.id)) || {}),
    }));

  // Include products created through the admin dashboard.
  const addedProducts = data.added.filter(
    (product) => !deletedIds.has(String(product.id)),
  );

  // Return admin products and API products together.
  return [...addedProducts, ...mergedApiProducts];
}

export function addAdminProduct(product) {
  const data = readStorage();

  const newProduct = {
    ...product,
    id: `nova-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  data.added.unshift(newProduct);
  writeStorage(data);

  return newProduct;
}

export function updateAdminProduct(productId, updates) {
  const data = readStorage();
  const id = String(productId);

  const addedIndex = data.added.findIndex(
    (product) => String(product.id) === id,
  );

  if (addedIndex !== -1) {
    data.added[addedIndex] = {
      ...data.added[addedIndex],
      ...updates,
      id: data.added[addedIndex].id,
    };
  } else {
    const updatedIndex = data.updated.findIndex(
      (product) => String(product.id) === id,
    );

    if (updatedIndex !== -1) {
      data.updated[updatedIndex] = {
        ...data.updated[updatedIndex],
        ...updates,
        id: data.updated[updatedIndex].id,
      };
    } else {
      data.updated.push({
        id: productId,
        ...updates,
      });
    }
  }

  writeStorage(data);
  return true;
}

export function deleteAdminProduct(productId) {
  const data = readStorage();
  const id = String(productId);

  data.added = data.added.filter((product) => String(product.id) !== id);

  data.updated = data.updated.filter((product) => String(product.id) !== id);

  if (!data.deleted.includes(id)) {
    data.deleted.push(id);
  }

  writeStorage(data);
  return true;
}
