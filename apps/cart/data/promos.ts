import type { PromoCode } from "@repo/types";

export const PROMOS: PromoCode[] = [
  { code: "SAVE10", type: "percent", value: 10 },
  { code: "WELCOME15", type: "percent", value: 15, minOrder: 50 },
  { code: "FREESHIP", type: "shipping", value: 0 },
];

export function findPromo(code: string): PromoCode | undefined {
  const normalized = code.trim().toUpperCase();
  return PROMOS.find((promo) => promo.code === normalized);
}
