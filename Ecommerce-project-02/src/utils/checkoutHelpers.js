import { CHECKOUT_CONFIG } from "../constants/checkoutConfig";

function roundMoney(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateCheckoutTotals(subtotal) {
  const safeSubtotal = roundMoney(Math.max(0, Number(subtotal) || 0));

  const tax = roundMoney(safeSubtotal * CHECKOUT_CONFIG.taxRate);

  const shipping =
    safeSubtotal === 0 || safeSubtotal >= CHECKOUT_CONFIG.freeShippingThreshold
      ? 0
      : CHECKOUT_CONFIG.shippingFee;

  const total = roundMoney(safeSubtotal + tax + shipping);

  return {
    subtotal: safeSubtotal,
    tax,
    shipping,
    total,
    freeShipping:
      safeSubtotal > 0 && safeSubtotal >= CHECKOUT_CONFIG.freeShippingThreshold,
    amountForFreeShipping: roundMoney(
      Math.max(0, CHECKOUT_CONFIG.freeShippingThreshold - safeSubtotal),
    ),
  };
}

export function getTaxPercentage() {
  return CHECKOUT_CONFIG.taxRate * 100;
}
