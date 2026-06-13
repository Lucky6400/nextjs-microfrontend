import { useEffect, useState } from "react";
import Image from "next/image";
import { getPromoCode } from "@repo/storage";
import { subscribeStorageChange } from "@repo/event-bus";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Separator,
} from "@repo/ui";
import PromoCodeInput from "@/components/PromoCodeInput";
import { useCart } from "@/hooks/useCart";
import { calculateCartTotals, formatCurrency } from "@/lib/cartTotals";

function goToCheckout(): void {
  window.location.href = "/checkout";
}

export default function CartPage() {
  const { items, subtotal, setQuantity, removeItem } = useCart();
  const [promoCode, setPromoCode] = useState<string | null>(null);

  useEffect(() => {
    setPromoCode(getPromoCode());
    return subscribeStorageChange((key) => {
      if (key.includes("promo")) {
        setPromoCode(getPromoCode());
      }
    });
  }, []);

  const totals = calculateCartTotals(subtotal, promoCode);

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Cart Microfrontend</p>
        <h1 className="text-3xl font-bold tracking-tight">Shopping Cart</h1>
        <p className="text-sm text-muted-foreground">
          Served from the <strong>cart</strong> remote on port 3002.
        </p>
      </header>

      {items.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            Your cart is empty. Add products from the shop to get started.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Items ({items.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex flex-col gap-4 border-b pb-4 last:border-b-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md border">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{formatCurrency(item.price)} each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => setQuantity(item.productId, item.quantity - 1)}
                    >
                      −
                    </Button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => setQuantity(item.productId, item.quantity + 1)}
                    >
                      +
                    </Button>
                  </div>
                  <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                    <p className="font-semibold">{formatCurrency(item.price * item.quantity)}</p>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive"
                      onClick={() => removeItem(item.productId)}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Promo Code</CardTitle>
              </CardHeader>
              <CardContent>
                <PromoCodeInput subtotal={subtotal} onApplied={() => setPromoCode(getPromoCode())} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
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
                  <span className="text-muted-foreground">Shipping estimate</span>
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
              </CardContent>
              <CardFooter>
                <Button type="button" className="w-full" size="lg" onClick={goToCheckout}>
                  Proceed to Checkout
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </section>
  );
}
