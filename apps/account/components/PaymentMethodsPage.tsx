import { FormEvent, useState } from "react";
import { generateId } from "@repo/storage";
import type { PaymentMethod } from "@repo/types";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Input, Label } from "@repo/ui";
import { usePaymentMethods } from "@/hooks/usePaymentMethods";

const CARD_BRANDS = ["Visa", "Mastercard", "Amex", "Discover"];

export default function PaymentMethodsPage() {
  const { methods, saveAll } = usePaymentMethods();
  const [brand, setBrand] = useState(CARD_BRANDS[0]);
  const [last4, setLast4] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("12");
  const [expiryYear, setExpiryYear] = useState(String(new Date().getFullYear() + 2));

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!/^\d{4}$/.test(last4)) return;

    const method: PaymentMethod = {
      id: generateId("card"),
      brand,
      last4,
      expiryMonth: Number(expiryMonth),
      expiryYear: Number(expiryYear),
      isDefault: methods.length === 0,
    };

    saveAll([...methods, method]);
    setLast4("");
  }

  function removeMethod(id: string): void {
    saveAll(methods.filter((method) => method.id !== id));
  }

  function setDefault(id: string): void {
    saveAll(
      methods.map((method) => ({
        ...method,
        isDefault: method.id === id,
      }))
    );
  }

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Account</p>
        <h1 className="text-3xl font-bold tracking-tight">Payment Methods</h1>
        <p className="text-sm text-muted-foreground">Mock saved cards stored in localStorage.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Add Card</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="card-brand">Brand</Label>
              <select
                id="card-brand"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={brand}
                onChange={(event) => setBrand(event.target.value)}
              >
                {CARD_BRANDS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="card-last4">Last 4 digits</Label>
              <Input
                id="card-last4"
                value={last4}
                onChange={(event) => setLast4(event.target.value.replace(/\D/g, "").slice(0, 4))}
                placeholder="4242"
                maxLength={4}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="card-month">Expiry month</Label>
              <Input
                id="card-month"
                type="number"
                min={1}
                max={12}
                value={expiryMonth}
                onChange={(event) => setExpiryMonth(event.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="card-year">Expiry year</Label>
              <Input
                id="card-year"
                type="number"
                min={new Date().getFullYear()}
                value={expiryYear}
                onChange={(event) => setExpiryYear(event.target.value)}
                required
              />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit">Save Card</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {methods.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No saved payment methods.
            </CardContent>
          </Card>
        ) : (
          methods.map((method) => (
            <Card key={method.id}>
              <CardContent className="flex flex-wrap items-center justify-between gap-4 pt-6">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">
                      {method.brand} ending in {method.last4}
                    </p>
                    {method.isDefault ? (
                      <Badge className="border-emerald-200 bg-emerald-50 text-emerald-800">Default</Badge>
                    ) : null}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Expires {method.expiryMonth}/{method.expiryYear}
                  </p>
                </div>
                <div className="flex gap-2">
                  {!method.isDefault ? (
                    <Button type="button" variant="outline" size="sm" onClick={() => setDefault(method.id)}>
                      Make Default
                    </Button>
                  ) : null}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                    onClick={() => removeMethod(method.id)}
                  >
                    Remove
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </section>
  );
}
