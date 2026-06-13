import { useEffect, useState } from "react";
import Image from "next/image";
import { getOrderById } from "@repo/storage";
import { subscribeStorageChange } from "@repo/event-bus";
import type { Order } from "@repo/types";
import { Badge, Card, CardContent, CardHeader, CardTitle, Separator } from "@repo/ui";
import { formatCurrency, formatOrderStatus } from "@/lib/returns";
import { formatDate } from "@/lib/format";

type OrderDetailPageProps = {
  orderId: string;
};

const statusVariant: Record<Order["status"], string> = {
  placed: "bg-blue-50 text-blue-800 border-blue-200",
  processing: "bg-amber-50 text-amber-800 border-amber-200",
  shipped: "bg-violet-50 text-violet-800 border-violet-200",
  delivered: "bg-emerald-50 text-emerald-800 border-emerald-200",
  cancelled: "bg-red-50 text-red-800 border-red-200",
};

export default function OrderDetailPage({ orderId }: OrderDetailPageProps) {
  const [order, setOrder] = useState<Order | undefined>();

  useEffect(() => {
    const load = () => setOrder(getOrderById(orderId));
    load();
    return subscribeStorageChange((key) => {
      if (key.includes("orders")) load();
    });
  }, [orderId]);

  if (!order) {
    return (
      <section className="mx-auto max-w-3xl">
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            Order <strong>{orderId}</strong> was not found.
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Order Detail</p>
          <h1 className="text-2xl font-bold tracking-tight">{order.id}</h1>
          <p className="text-sm text-muted-foreground">Placed {formatDate(order.createdAt)}</p>
        </div>
        <Badge className={statusVariant[order.status]}>{formatOrderStatus(order.status)}</Badge>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Items</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {order.items.map((item) => (
            <div key={item.productId} className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border">
                <Image src={item.imageUrl} alt={item.name} fill className="object-cover" sizes="64px" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  Qty {item.quantity} · {formatCurrency(item.price)} each
                </p>
              </div>
              <p className="font-semibold">{formatCurrency(item.price * item.quantity)}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Shipping Address</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <p className="font-medium text-foreground">{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.line1}</p>
            {order.shippingAddress.line2 ? <p>{order.shippingAddress.line2}</p> : null}
            <p>
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
            </p>
            <p>{order.shippingAddress.phone}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Payment & Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span>{formatCurrency(order.shipping)}</span>
            </div>
            {order.discount > 0 ? (
              <div className="flex justify-between text-emerald-700">
                <span>Discount</span>
                <span>-{formatCurrency(order.discount)}</span>
              </div>
            ) : null}
            <Separator />
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
            <p className="pt-2 text-muted-foreground">Card ending in {order.paymentLast4}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Timeline</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {order.timeline.map((event) => (
            <div key={event.status} className="flex gap-3">
              <div
                className={`mt-1 h-3 w-3 shrink-0 rounded-full ${
                  event.completed ? "bg-primary" : "bg-muted"
                }`}
              />
              <div>
                <p className={`text-sm font-medium ${event.completed ? "" : "text-muted-foreground"}`}>
                  {event.label}
                </p>
                {event.completed && event.timestamp ? (
                  <p className="text-xs text-muted-foreground">{formatDate(event.timestamp)}</p>
                ) : null}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
