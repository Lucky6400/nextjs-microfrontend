import { FormEvent, useEffect, useState } from "react";
import type { CartItem, CheckoutDraft } from "@repo/types";
import {
  addOrder,
  clearCart,
  clearCheckoutDraft,
  getCart,
  getCheckoutDraft,
  getPromoCode,
  setPromoCode,
} from "@repo/storage";
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@repo/ui";
import OrderSummary from "@/components/OrderSummary";
import { isValidLuhn, maskCardLast4 } from "@/lib/luhn";
import { createOrder } from "@/lib/order";

function goToShipping(): void {
  window.location.href = "/checkout/shipping";
}

function goToSuccess(orderId: string): void {
  window.location.href = `/payment/success?orderId=${encodeURIComponent(orderId)}`;
}

export default function PaymentPage() {
  const [draft, setDraft] = useState<CheckoutDraft | null>(null);
  const [items, setItems] = useState<CartItem[]>([]);
  const [promoCode, setPromoCodeState] = useState<string | null>(null);
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardError, setCardError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setDraft(getCheckoutDraft());
    setItems(getCart());
    setPromoCodeState(getPromoCode());
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    setCardError(null);

    if (!draft) {
      goToShipping();
      return;
    }

    if (items.length === 0) {
      setCardError("Your cart is empty.");
      return;
    }

    if (!isValidLuhn(cardNumber)) {
      setCardError("Enter a valid card number.");
      return;
    }

    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      setCardError("Expiry must be MM/YY.");
      return;
    }

    if (!/^\d{3,4}$/.test(cvc)) {
      setCardError("Enter a valid CVC.");
      return;
    }

    setSubmitting(true);

    const order = createOrder({
      items,
      shippingAddress: draft.shippingAddress,
      email: draft.email,
      paymentLast4: maskCardLast4(cardNumber),
      promoCode,
    });

    addOrder(order);
    clearCart();
    clearCheckoutDraft();
    setPromoCode(null);

    goToSuccess(order.id);
  }

  if (!draft) {
    return (
      <section className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-2xl font-bold">Payment</h1>
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            Complete shipping before entering payment details.
          </CardContent>
        </Card>
        <Button type="button" onClick={goToShipping}>
          Go to shipping
        </Button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Checkout</p>
        <h1 className="text-3xl font-bold tracking-tight">Payment</h1>
        <p className="text-sm text-muted-foreground">Mock payment — no real charges are made.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Card details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cardNumber">Card number</Label>
                <Input
                  id="cardNumber"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  required
                  value={cardNumber}
                  onChange={(event) => setCardNumber(event.target.value)}
                  placeholder="4111 1111 1111 1111"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="expiry">Expiry (MM/YY)</Label>
                  <Input
                    id="expiry"
                    autoComplete="cc-exp"
                    required
                    value={expiry}
                    onChange={(event) => setExpiry(event.target.value)}
                    placeholder="12/28"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <Input
                    id="cvc"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    required
                    value={cvc}
                    onChange={(event) => setCvc(event.target.value)}
                    placeholder="123"
                  />
                </div>
              </div>

              {cardError ? <p className="text-sm text-destructive">{cardError}</p> : null}
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full" size="lg" disabled={submitting}>
                {submitting ? "Processing…" : "Place order"}
              </Button>
            </CardFooter>
          </Card>
        </form>

        <OrderSummary items={items} promoCode={promoCode} />
      </div>
    </section>
  );
}
