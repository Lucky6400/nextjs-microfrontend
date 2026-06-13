import Image from "next/image";
import type { CartItem } from "@repo/types";
import { Badge, Card, CardContent, CardHeader, CardTitle, Separator } from "@repo/ui";
import { calculateCheckoutTotals, formatCurrency } from "@/lib/checkoutTotals";

type OrderSummaryProps = {
  items: CartItem[];
  promoCode: string | null;
};

export default function OrderSummary({ items, promoCode }: OrderSummaryProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totals = calculateCheckoutTotals(subtotal, promoCode);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-3">
          {items.map((item) => (
            <li key={item.productId} className="flex gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  Qty {item.quantity} · {formatCurrency(item.price)}
                </p>
              </div>
              <p className="text-sm font-medium">{formatCurrency(item.price * item.quantity)}</p>
            </li>
          ))}
        </ul>

        <Separator />

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatCurrency(totals.subtotal)}</span>
          </div>
          {totals.appliedPromo ? (
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-muted-foreground">
                Promo
                <Badge className="border-emerald-200 bg-emerald-50 text-emerald-800">
                  {totals.appliedPromo.code}
                </Badge>
              </span>
              {totals.discount > 0 ? (
                <span className="text-emerald-700">-{formatCurrency(totals.discount)}</span>
              ) : null}
            </div>
          ) : null}
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>
            <span>
              {totals.shipping === 0 ? (
                <span className="text-emerald-700">Free</span>
              ) : (
                formatCurrency(totals.shipping)
              )}
            </span>
          </div>
          <Separator />
          <div className="flex justify-between text-base font-semibold">
            <span>Total</span>
            <span>{formatCurrency(totals.total)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
