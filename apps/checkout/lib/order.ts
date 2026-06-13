import { generateId } from "@repo/storage";
import type { CartItem, Order, OrderItem, OrderTimelineEvent, ShippingAddress } from "@repo/types";
import { calculateCheckoutTotals } from "@/lib/checkoutTotals";

function buildTimeline(placedAt: string): OrderTimelineEvent[] {
  return [
    { status: "placed", label: "Order placed", timestamp: placedAt, completed: true },
    { status: "processing", label: "Processing", timestamp: placedAt, completed: false },
    { status: "shipped", label: "Shipped", timestamp: "", completed: false },
    { status: "delivered", label: "Delivered", timestamp: "", completed: false },
  ];
}

function toOrderItems(items: CartItem[]): OrderItem[] {
  return items.map((item) => ({
    productId: item.productId,
    name: item.name,
    price: item.price,
    quantity: item.quantity,
    imageUrl: item.imageUrl,
  }));
}

export type CreateOrderInput = {
  items: CartItem[];
  shippingAddress: ShippingAddress;
  email: string;
  paymentLast4: string;
  promoCode: string | null;
};

export function createOrder(input: CreateOrderInput): Order {
  const subtotal = input.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totals = calculateCheckoutTotals(subtotal, input.promoCode);
  const createdAt = new Date().toISOString();

  return {
    id: generateId("ord"),
    items: toOrderItems(input.items),
    subtotal: totals.subtotal,
    shipping: totals.shipping,
    discount: totals.discount,
    total: totals.total,
    status: "placed",
    timeline: buildTimeline(createdAt),
    shippingAddress: input.shippingAddress,
    email: input.email,
    paymentLast4: input.paymentLast4,
    promoCode: totals.appliedPromo?.code,
    createdAt,
  };
}
