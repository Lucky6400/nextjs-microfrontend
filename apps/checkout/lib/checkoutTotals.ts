import type { PromoCode } from "@repo/types";
import { findPromo } from "@/data/promos";

const STANDARD_SHIPPING = 5.99;

export type CheckoutTotals = {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  appliedPromo: PromoCode | null;
};

export function calculateCheckoutTotals(subtotal: number, promoCode: string | null): CheckoutTotals {
  const shipping = subtotal > 0 ? STANDARD_SHIPPING : 0;

  if (!promoCode) {
    return { subtotal, discount: 0, shipping, total: subtotal + shipping, appliedPromo: null };
  }

  const promo = findPromo(promoCode);
  if (!promo) {
    return { subtotal, discount: 0, shipping, total: subtotal + shipping, appliedPromo: null };
  }

  if (promo.minOrder !== undefined && subtotal < promo.minOrder) {
    return { subtotal, discount: 0, shipping, total: subtotal + shipping, appliedPromo: null };
  }

  let discount = 0;
  let finalShipping = shipping;

  if (promo.type === "percent") {
    discount = subtotal * (promo.value / 100);
  } else if (promo.type === "fixed") {
    discount = promo.value;
  } else if (promo.type === "shipping") {
    finalShipping = 0;
  }

  const total = Math.max(0, subtotal - discount + finalShipping);

  return {
    subtotal,
    discount,
    shipping: finalShipping,
    total,
    appliedPromo: promo,
  };
}

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
