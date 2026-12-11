/** Quantity discount: 1% per item from the second one on, capped at 10% (reached at 11 items). */
export const DISCOUNT_PERCENT_PER_ITEM = 1;
export const MAX_DISCOUNT_PERCENT = 10;

export type OrderPricing = {
  quantity: number;
  subtotal: number;
  discountPercent: number;
  discountAmount: number;
  total: number;
};

const roundToGrosz = (value: number) => Math.round(value * 100) / 100;

export function getQuantityDiscountPercent(quantity: number) {
  const discountedItems = Math.max(quantity - 1, 0);
  return Math.min(discountedItems * DISCOUNT_PERCENT_PER_ITEM, MAX_DISCOUNT_PERCENT);
}

export function calculateOrderPricing(unitPrice: number, quantity: number): OrderPricing {
  const subtotal = roundToGrosz(unitPrice * quantity);
  const discountPercent = getQuantityDiscountPercent(quantity);
  const discountAmount = roundToGrosz((subtotal * discountPercent) / 100);
  return {
    quantity,
    subtotal,
    discountPercent,
    discountAmount,
    total: roundToGrosz(subtotal - discountAmount),
  };
}
