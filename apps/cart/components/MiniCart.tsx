import { useEffect, useState } from "react";
import Image from "next/image";
import { getPromoCode } from "@repo/storage";
import { subscribeStorageChange } from "@repo/event-bus";
import { Badge, Button, Separator } from "@repo/ui";
import { useCart } from "@/hooks/useCart";
import { calculateCartTotals, formatCurrency } from "@/lib/cartTotals";

function goToCheckout(): void {
  window.location.href = "/checkout";
}

export default function MiniCart() {
  const { items, subtotal, itemCount } = useCart();
  const [open, setOpen] = useState(false);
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
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="relative gap-2"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mini-cart-panel"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <circle cx="8" cy="21" r="1" />
          <circle cx="19" cy="21" r="1" />
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
        </svg>
        Cart
        {itemCount > 0 ? (
          <Badge className="border-primary/20 bg-primary text-primary-foreground">{itemCount}</Badge>
        ) : null}
      </Button>

      {open ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/40"
            aria-label="Close cart"
            onClick={() => setOpen(false)}
          />
          <aside
            id="mini-cart-panel"
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md translate-x-0 flex-col border-l bg-background shadow-xl transition-transform duration-300 ease-in-out"
            aria-hidden={false}
          >
        <header className="flex items-center justify-between border-b px-6 py-4">
          <div>
            <h2 className="text-xl font-bold">Your Cart</h2>
          </div>
          <Button type="button" variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close panel">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </Button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <p className="text-sm text-muted-foreground">Your cart is empty.</p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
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
                    <p className="truncate font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">Qty {item.quantity}</p>
                    <p className="text-sm font-semibold">{formatCurrency(item.price * item.quantity)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="border-t px-6 py-4">
          <div className="mb-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">{formatCurrency(totals.subtotal)}</span>
            </div>
            {totals.discount > 0 ? (
              <div className="flex justify-between text-emerald-700">
                <span>Discount</span>
                <span>-{formatCurrency(totals.discount)}</span>
              </div>
            ) : null}
          </div>
          <Separator className="mb-4" />
          <Button type="button" className="w-full" disabled={items.length === 0} onClick={goToCheckout}>
            Checkout
          </Button>
        </footer>
          </aside>
        </>
      ) : null}
    </>
  );
}
