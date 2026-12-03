import { useCallback, useEffect, useState } from "react";

const PRODUCTS_API = "https://fakestoreapi.com/products";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [requestKey, setRequestKey] = useState(0);

  const refetch = useCallback(() => {
    setRequestKey((current) => current + 1);
  }, []);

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

        setProducts(data);
      } catch (err) {
        if (err.name === "AbortError") return;

        console.error("Product API error:", err);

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

  return {
    products,
    loading,
    error,
    refetch,
  };
}
