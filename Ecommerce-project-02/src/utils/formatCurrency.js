const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatCurrency(amount) {
  if (typeof amount !== "number" || !Number.isFinite(amount)) {
    return "$0.00";
  }

  return currencyFormatter.format(amount);
}
