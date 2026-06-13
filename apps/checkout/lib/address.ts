import type { ShippingAddress } from "@repo/types";

export const EMPTY_SHIPPING_ADDRESS: ShippingAddress = {
  fullName: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  zip: "",
  country: "US",
  phone: "",
};

export function formatShippingAddress(address: ShippingAddress): string {
  const lines = [
    address.fullName,
    address.line1,
    address.line2,
    `${address.city}, ${address.state} ${address.zip}`,
    address.country,
    address.phone,
  ].filter((line) => line && line.trim().length > 0);

  return lines.join("\n");
}
