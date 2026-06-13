import { addReturn, generateId, getOrderById } from "@repo/storage";
import type { OrderItem, ReturnRequest, ReturnStatus } from "@repo/types";

export const RETURN_REASONS = [
  "Wrong item received",
  "Item damaged",
  "Changed my mind",
  "Doesn't fit / wrong size",
  "Not as described",
  "Arrived too late",
] as const;

export type ReturnReason = (typeof RETURN_REASONS)[number];

function buildReturnTimeline(): ReturnRequest["timeline"] {
  const now = new Date().toISOString();
  return [
    { status: "requested", label: "Return requested", timestamp: now, completed: true },
    { status: "approved", label: "Awaiting approval", timestamp: now, completed: false },
    { status: "shipped", label: "Ship return package", timestamp: "", completed: false },
    { status: "received", label: "Item received", timestamp: "", completed: false },
    { status: "refunded", label: "Refund issued", timestamp: "", completed: false },
  ];
}

export function createReturnFromOrder(
  orderId: string,
  items: OrderItem[],
  reason: string,
  type: "refund" | "exchange"
): ReturnRequest | null {
  const order = getOrderById(orderId);
  if (!order) return null;

  const ret: ReturnRequest = {
    id: generateId("ret"),
    orderId,
    items,
    reason,
    type,
    status: "requested",
    createdAt: new Date().toISOString(),
    timeline: buildReturnTimeline(),
  };

  addReturn(ret);
  return ret;
}

export function formatReturnStatus(status: ReturnStatus): string {
  const labels: Record<ReturnStatus, string> = {
    requested: "Requested",
    approved: "Approved",
    shipped: "Shipped",
    received: "Received",
    refunded: "Refunded",
  };
  return labels[status];
}

export function formatOrderStatus(status: string): string {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
}
