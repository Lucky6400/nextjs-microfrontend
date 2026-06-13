import { useEffect, useState } from "react";
import { getOrders } from "@repo/storage";
import { subscribeStorageChange } from "@repo/event-bus";
import type { Order } from "@repo/types";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import { formatCurrency, formatOrderStatus } from "@/lib/returns";
import { formatDate } from "@/lib/format";

const statusVariant: Record<Order["status"], string> = {
  placed: "bg-blue-50 text-blue-800 border-blue-200",
  processing: "bg-amber-50 text-amber-800 border-amber-200",
  shipped: "bg-violet-50 text-violet-800 border-violet-200",
  delivered: "bg-emerald-50 text-emerald-800 border-emerald-200",
  cancelled: "bg-red-50 text-red-800 border-red-200",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    setOrders(getOrders());
    return subscribeStorageChange((key) => {
      if (key.includes("orders")) setOrders(getOrders());
    });
  }, []);

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Orders Microfrontend</p>
        <h1 className="text-3xl font-bold tracking-tight">Your Orders</h1>
        <p className="text-sm text-muted-foreground">
          Served from the <strong>orders</strong> remote on port 3006.
        </p>
      </header>

      {orders.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            No orders yet. Complete a checkout to see your order history here.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
                <div>
                  <CardTitle className="text-base font-semibold">Order {order.id}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Placed {formatDate(order.createdAt)} · {order.items.length} item
                    {order.items.length !== 1 ? "s" : ""}
                  </p>
                </div>
                <Badge className={statusVariant[order.status]}>{formatOrderStatus(order.status)}</Badge>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center justify-between gap-4">
                <div className="text-sm text-muted-foreground">
                  {order.items.map((item) => item.name).join(", ")}
                </div>
                <p className="font-semibold">{formatCurrency(order.total)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
