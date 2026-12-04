import { useCallback, useEffect, useState } from "react";

import { mergeAdminProducts } from "../utils/adminProductStorage";

const PRODUCTS_API = "https://fakestoreapi.com/products";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [requestKey, setRequestKey] = useState(0);

  const refetch = useCallback(() => {
    setRequestKey((current) => current + 1);
  }, []);

  // Fetch API products and merge admin-created products.
  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(PRODUCTS_API, {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `Unable to fetch products. Server returned ${response.status}.`,
          );
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid product data received from API.");
        }

        // Combine FakeStoreAPI products with admin products.
        const mergedProducts = mergeAdminProducts(data);

        setProducts(mergedProducts);
      } catch (err) {
        if (err.name === "AbortError") return;

        console.error("Product API error:", err);

        // Still show admin-created products if the API fails.
        setProducts(mergeAdminProducts([]));

        setError(err.message || "Something went wrong while loading products.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      controller.abort();
    };
  }, [requestKey]);

  // Refresh products when admin adds, updates, or deletes a product.
  useEffect(() => {
    const handleProductsUpdated = () => {
      refetch();
    };

    window.addEventListener("nova-products-updated", handleProductsUpdated);

    return () => {
      window.removeEventListener(
        "nova-products-updated",
        handleProductsUpdated,
      );
    };
  }, [refetch]);

  return {
    products,
    loading,
    error,
    refetch,
  };
}
