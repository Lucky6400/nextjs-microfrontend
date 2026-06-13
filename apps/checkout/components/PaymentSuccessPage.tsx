import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import type { Order } from "@repo/types";
import { getOrderById } from "@repo/storage";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  buttonVariants,
  cn,
} from "@repo/ui";
import { formatCurrency } from "@/lib/checkoutTotals";

export type PaymentSuccessPageProps = {
  orderId?: string;
};

function resolveOrderId(propOrderId: string | undefined, queryOrderId: string | string[] | undefined): string | undefined {
  if (propOrderId) {
    return propOrderId;
  }
  if (typeof queryOrderId === "string") {
    return queryOrderId;
  }
  return undefined;
}

export default function PaymentSuccessPage({ orderId: orderIdProp }: PaymentSuccessPageProps) {
  const router = useRouter();
  const [order, setOrder] = useState<Order | undefined>(undefined);
  const orderId = resolveOrderId(orderIdProp, router.query.orderId);

  useEffect(() => {
    if (!orderId) {
      setOrder(undefined);
      return;
    }
    setOrder(getOrderById(orderId));
  }, [orderId]);

  return (
    <section className="mx-auto max-w-lg space-y-6 text-center">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Payment successful</p>
        <h1 className="text-3xl font-bold tracking-tight">Thank you for your order</h1>
        <p className="text-sm text-muted-foreground">
          {orderId ? `Order ${orderId}` : "Your payment was processed."}
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Order confirmed</CardTitle>
          <CardDescription>
            {order
              ? `Total charged: ${formatCurrency(order.total)}`
              : "We are preparing your confirmation details."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {order ? (
            <p className="text-sm text-muted-foreground">
              A confirmation email will be sent to {order.email}.
            </p>
          ) : orderId ? (
            <p className="text-sm text-muted-foreground">
              Order details are not available in this session.
            </p>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            {orderId ? (
              <Link
                href={`/orders/${orderId}`}
                className={cn(buttonVariants({ variant: "outline" }), "inline-flex")}
              >
                View receipt
              </Link>
            ) : null}
            <Link href="/" className={cn(buttonVariants(), "inline-flex")}>
              Continue shopping
            </Link>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
