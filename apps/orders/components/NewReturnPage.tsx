import { FormEvent, useEffect, useState } from "react";
import { getOrderById, getOrders } from "@repo/storage";
import { subscribeStorageChange } from "@repo/event-bus";
import type { Order, OrderItem } from "@repo/types";
import { Button, Card, CardContent, CardHeader, CardTitle, Label } from "@repo/ui";
import { RETURN_REASONS, createReturnFromOrder } from "@/lib/returns";

type NewReturnPageProps = {
  orderId?: string;
};

export default function NewReturnPage({ orderId: initialOrderId }: NewReturnPageProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrderId, setSelectedOrderId] = useState(initialOrderId ?? "");
  const [order, setOrder] = useState<Order | undefined>();
  const [selectedItems, setSelectedItems] = useState<Record<string, boolean>>({});
  const [reason, setReason] = useState<string>(RETURN_REASONS[0]);
  const [type, setType] = useState<"refund" | "exchange">("refund");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setOrders(getOrders());
    return subscribeStorageChange((key) => {
      if (key.includes("orders")) setOrders(getOrders());
    });
  }, []);

  useEffect(() => {
    if (initialOrderId) setSelectedOrderId(initialOrderId);
  }, [initialOrderId]);

  useEffect(() => {
    const found = selectedOrderId ? getOrderById(selectedOrderId) : undefined;
    setOrder(found);
    if (found) {
      const initial: Record<string, boolean> = {};
      found.items.forEach((item) => {
        initial[item.productId] = true;
      });
      setSelectedItems(initial);
    } else {
      setSelectedItems({});
    }
    setSubmitted(null);
    setError(null);
  }, [selectedOrderId]);

  function toggleItem(productId: string) {
    setSelectedItems((prev) => ({ ...prev, [productId]: !prev[productId] }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!order) {
      setError("Please select a valid order.");
      return;
    }

    const items: OrderItem[] = order.items.filter((item) => selectedItems[item.productId]);
    if (items.length === 0) {
      setError("Select at least one item to return.");
      return;
    }

    const created = createReturnFromOrder(order.id, items, reason, type);
    if (!created) {
      setError("Unable to create return. Please try again.");
      return;
    }

    setSubmitted(created.id);
  }

  if (submitted) {
    return (
      <section className="mx-auto max-w-2xl">
        <Card>
          <CardContent className="space-y-3 py-10 text-center">
            <p className="text-lg font-semibold">Return submitted</p>
            <p className="text-sm text-muted-foreground">
              Your return request <strong>{submitted}</strong> has been created. You will receive
              instructions by email within one business day.
            </p>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">New Return</p>
        <h1 className="text-3xl font-bold tracking-tight">Start a Return</h1>
        <p className="text-sm text-muted-foreground">
          Select an order and the items you would like to return or exchange.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Return Request</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="order-select">Order</Label>
              <select
                id="order-select"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={selectedOrderId}
                onChange={(e) => setSelectedOrderId(e.target.value)}
              >
                <option value="">Select an order…</option>
                {orders.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.id} — {o.items.length} item{o.items.length !== 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>

            {order ? (
              <div className="space-y-3">
                <Label>Items to return</Label>
                {order.items.map((item) => (
                  <label
                    key={item.productId}
                    className="flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2"
                  >
                    <input
                      type="checkbox"
                      checked={!!selectedItems[item.productId]}
                      onChange={() => toggleItem(item.productId)}
                      className="h-4 w-4"
                    />
                    <span className="text-sm">
                      {item.name} (Qty {item.quantity})
                    </span>
                  </label>
                ))}
              </div>
            ) : null}

            <div className="space-y-2">
              <Label htmlFor="reason">Reason</Label>
              <select
                id="reason"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              >
                {RETURN_REASONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label>Return type</Label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="return-type"
                    checked={type === "refund"}
                    onChange={() => setType("refund")}
                  />
                  Refund
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="return-type"
                    checked={type === "exchange"}
                    onChange={() => setType("exchange")}
                  />
                  Exchange
                </label>
              </div>
            </div>

            {error ? <p className="text-sm text-destructive">{error}</p> : null}

            <Button type="submit" disabled={!order}>
              Submit Return Request
            </Button>
          </form>
        </CardContent>
      </Card>

      {orders.length === 0 ? (
        <p className="text-center text-sm text-muted-foreground">
          No orders available. Place an order first to start a return.
        </p>
      ) : null}
    </section>
  );
}
