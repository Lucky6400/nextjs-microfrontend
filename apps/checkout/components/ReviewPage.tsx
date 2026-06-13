import { useEffect, useState } from "react";
import type { CartItem, CheckoutDraft } from "@repo/types";
import { getCart, getCheckoutDraft, getPromoCode, setCheckoutDraft } from "@repo/storage";
import { Button, Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import OrderSummary from "@/components/OrderSummary";
import { formatShippingAddress } from "@/lib/address";

function goToPayment(): void {
  window.location.href = "/checkout/payment";
}

function goToShipping(): void {
  window.location.href = "/checkout/shipping";
}

export default function ReviewPage() {
  const [draft, setDraft] = useState<CheckoutDraft | null>(null);
  const [items, setItems] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState<string | null>(null);

  useEffect(() => {
    setDraft(getCheckoutDraft());
    setItems(getCart());
    setPromoCode(getPromoCode());
  }, []);

  function handleContinue(): void {
    if (!draft) {
      goToShipping();
      return;
    }

    setCheckoutDraft({
      ...draft,
      step: "review",
    });

    goToPayment();
  }

  if (!draft) {
    return (
      <section className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-2xl font-bold">Review your order</h1>
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            Shipping details are missing. Please complete the shipping step first.
          </CardContent>
        </Card>
        <Button type="button" onClick={goToShipping}>
          Go to shipping
        </Button>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-2xl font-bold">Review your order</h1>
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            Your cart is empty. Add items before checking out.
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Checkout</p>
        <h1 className="text-3xl font-bold tracking-tight">Review your order</h1>
        <p className="text-sm text-muted-foreground">Confirm shipping and items before payment.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Shipping to</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">{draft.email}</p>
            <pre className="whitespace-pre-wrap font-sans text-sm">
              {formatShippingAddress(draft.shippingAddress)}
            </pre>
            <Button type="button" variant="outline" size="sm" onClick={goToShipping}>
              Edit shipping
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <OrderSummary items={items} promoCode={promoCode} />
          <Button type="button" className="w-full" size="lg" onClick={handleContinue}>
            Continue to payment
          </Button>
        </div>
      </div>
    </section>
  );
}
