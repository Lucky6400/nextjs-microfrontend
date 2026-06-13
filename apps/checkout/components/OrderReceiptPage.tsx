import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { Order } from "@repo/types";
import { getOrderById } from "@repo/storage";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Separator,
  buttonVariants,
  cn,
} from "@repo/ui";
import { formatShippingAddress } from "@/lib/address";
import { formatCurrency } from "@/lib/checkoutTotals";

export type OrderReceiptPageProps = {
  orderId: string;
};

export default function OrderReceiptPage({ orderId }: OrderReceiptPageProps) {
  const [order, setOrder] = useState<Order | undefined>(undefined);

  useEffect(() => {
    setOrder(getOrderById(orderId));
  }, [orderId]);

  if (!order) {
    return (
      <section className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-2xl font-bold">Order receipt</h1>
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            Order <span className="font-mono">{orderId}</span> was not found.
          </CardContent>
        </Card>
        <Link href="/" className={cn(buttonVariants({ variant: "outline" }), "inline-flex")}>
          Back to shop
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Order receipt</p>
          <h1 className="text-3xl font-bold tracking-tight">{order.id}</h1>
          <p className="text-sm text-muted-foreground">
            Placed {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>
        <Badge className="w-fit capitalize">{order.status}</Badge>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Items</CardTitle>
          <CardDescription>{order.email}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="space-y-3">
            {order.items.map((item) => (
              <li key={item.productId} className="flex gap-3">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Qty {item.quantity} · {formatCurrency(item.price)}
                  </p>
                </div>
                <p className="font-medium">{formatCurrency(item.price * item.quantity)}</p>
              </li>
            ))}
          </ul>

          <Separator />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>
            {order.discount > 0 ? (
              <div className="flex justify-between text-emerald-700">
                <span>Discount</span>
                <span>-{formatCurrency(order.discount)}</span>
              </div>
            ) : null}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span>{formatCurrency(order.shipping)}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-base font-semibold">
              <span>Total</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Shipping address</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="whitespace-pre-wrap font-sans text-sm text-muted-foreground">
              {formatShippingAddress(order.shippingAddress)}
            </pre>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Payment</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <p>Card ending in {order.paymentLast4}</p>
            {order.promoCode ? <p>Promo: {order.promoCode}</p> : null}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-3">
            {order.timeline.map((event) => (
              <li key={event.status} className="flex items-start gap-3 text-sm">
                <span
                  className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                    event.completed ? "bg-emerald-600" : "bg-muted"
                  }`}
                />
                <div>
                  <p className="font-medium">{event.label}</p>
                  {event.timestamp ? (
                    <p className="text-muted-foreground">
                      {new Date(event.timestamp).toLocaleString()}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>
    </section>
  );
}
