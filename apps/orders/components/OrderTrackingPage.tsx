import { FormEvent, useEffect, useState } from "react";
import { getOrderById } from "@repo/storage";
import { subscribeStorageChange } from "@repo/event-bus";
import type { Order } from "@repo/types";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Input, Label } from "@repo/ui";
import { formatOrderStatus } from "@/lib/returns";
import { formatDate } from "@/lib/format";

type OrderTrackingPageProps = {
  orderId?: string;
};

export default function OrderTrackingPage({ orderId: initialOrderId }: OrderTrackingPageProps) {
  const [lookupId, setLookupId] = useState(initialOrderId ?? "");
  const [activeId, setActiveId] = useState(initialOrderId ?? "");
  const [order, setOrder] = useState<Order | undefined>();

  useEffect(() => {
    if (initialOrderId) {
      setLookupId(initialOrderId);
      setActiveId(initialOrderId);
    }
  }, [initialOrderId]);

  useEffect(() => {
    if (!activeId) {
      setOrder(undefined);
      return;
    }
    const load = () => setOrder(getOrderById(activeId));
    load();
    return subscribeStorageChange((key) => {
      if (key.includes("orders")) load();
    });
  }, [activeId]);

  function handleLookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setActiveId(lookupId.trim());
  }

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Order Tracking</p>
        <h1 className="text-3xl font-bold tracking-tight">Track Your Order</h1>
        <p className="text-sm text-muted-foreground">
          Enter your order ID to view the latest shipping updates.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Lookup Order</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLookup} className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex-1 space-y-2">
              <Label htmlFor="order-id">Order ID</Label>
              <Input
                id="order-id"
                value={lookupId}
                onChange={(e) => setLookupId(e.target.value)}
                placeholder="e.g. ord_m2x9k3"
              />
            </div>
            <Button type="submit">Track</Button>
          </form>
        </CardContent>
      </Card>

      {activeId && !order ? (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            No order found for <strong>{activeId}</strong>.
          </CardContent>
        </Card>
      ) : null}

      {order ? (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-lg">{order.id}</CardTitle>
            <Badge>{formatOrderStatus(order.status)}</Badge>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-sm text-muted-foreground">
              Shipped to {order.shippingAddress.city}, {order.shippingAddress.state}
            </p>
            <ol className="space-y-4 border-l-2 border-muted pl-6">
              {order.timeline.map((event) => (
                <li key={event.status} className="relative">
                  <span
                    className={`absolute -left-[1.6rem] top-1 h-3 w-3 rounded-full border-2 border-background ${
                      event.completed ? "bg-primary" : "bg-muted"
                    }`}
                  />
                  <p className={`font-medium ${event.completed ? "" : "text-muted-foreground"}`}>
                    {event.label}
                  </p>
                  {event.completed && event.timestamp ? (
                    <p className="text-xs text-muted-foreground">{formatDate(event.timestamp)}</p>
                  ) : null}
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      ) : null}
    </section>
  );
}
