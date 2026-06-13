import type { PromoCode } from "@repo/types";

export const promoCodes: PromoCode[] = [
  {
    code: "WELCOME15",
    type: "percent",
    value: 15,
    minOrder: 50,
  },
  {
    code: "SAVE25",
    type: "fixed",
    value: 25,
    minOrder: 150,
  },
  {
    code: "FREESHIP",
    type: "shipping",
    value: 0,
    minOrder: 75,
  },
];
