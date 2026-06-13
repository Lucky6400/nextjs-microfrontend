import { FormEvent, useEffect, useState } from "react";
import type { Address, ShippingAddress } from "@repo/types";
import {
  getAddresses,
  getAuth,
  getCheckoutDraft,
  setCheckoutDraft,
} from "@repo/storage";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@repo/ui";
import { EMPTY_SHIPPING_ADDRESS } from "@/lib/address";

function goToReview(): void {
  window.location.href = "/checkout/review";
}

function addressToShipping(address: Address): ShippingAddress {
  return {
    fullName: address.fullName,
    line1: address.line1,
    line2: address.line2,
    city: address.city,
    state: address.state,
    zip: address.zip,
    country: address.country,
    phone: address.phone,
  };
}

export default function ShippingPage() {
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState<ShippingAddress>(EMPTY_SHIPPING_ADDRESS);
  const [savedAddresses, setSavedAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);

  useEffect(() => {
    const session = getAuth();
    const draft = getCheckoutDraft();
    const addresses = getAddresses();

    setSavedAddresses(addresses);
    setEmail(draft?.email ?? session?.user.email ?? "");

    if (draft?.shippingAddress.fullName) {
      setAddress(draft.shippingAddress);
      const match = addresses.find(
        (item) =>
          item.line1 === draft.shippingAddress.line1 && item.zip === draft.shippingAddress.zip
      );
      setSelectedAddressId(match?.id ?? null);
      return;
    }

    const defaultAddress = addresses.find((item) => item.isDefault) ?? addresses[0];
    if (defaultAddress) {
      setAddress(addressToShipping(defaultAddress));
      setSelectedAddressId(defaultAddress.id);
    }
  }, []);

  function handleAddressSelect(id: string): void {
    const saved = savedAddresses.find((item) => item.id === id);
    if (!saved) {
      return;
    }
    setSelectedAddressId(id);
    setAddress(addressToShipping(saved));
  }

  function updateField<K extends keyof ShippingAddress>(field: K, value: ShippingAddress[K]): void {
    setSelectedAddressId(null);
    setAddress((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    setCheckoutDraft({
      email,
      shippingAddress: address,
      step: "shipping",
    });

    goToReview();
  }

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Checkout</p>
        <h1 className="text-3xl font-bold tracking-tight">Shipping</h1>
        <p className="text-sm text-muted-foreground">Where should we send your order?</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        {savedAddresses.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Saved addresses</CardTitle>
              <CardDescription>Select a saved address or enter a new one below.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {savedAddresses.map((saved) => (
                <label
                  key={saved.id}
                  className="flex cursor-pointer items-start gap-3 rounded-lg border p-3 has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                >
                  <input
                    type="radio"
                    name="savedAddress"
                    className="mt-1"
                    checked={selectedAddressId === saved.id}
                    onChange={() => handleAddressSelect(saved.id)}
                  />
                  <span className="text-sm">
                    <span className="font-medium">{saved.label}</span>
                    <span className="mt-1 block text-muted-foreground">
                      {saved.fullName}, {saved.line1}, {saved.city}, {saved.state} {saved.zip}
                    </span>
                  </span>
                </label>
              ))}
            </CardContent>
          </Card>
        ) : null}

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Delivery details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fullName">Full name</Label>
              <Input
                id="fullName"
                required
                value={address.fullName}
                onChange={(event) => updateField("fullName", event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="line1">Address line 1</Label>
              <Input
                id="line1"
                required
                value={address.line1}
                onChange={(event) => updateField("line1", event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="line2">Address line 2 (optional)</Label>
              <Input
                id="line2"
                value={address.line2 ?? ""}
                onChange={(event) => updateField("line2", event.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  required
                  value={address.city}
                  onChange={(event) => updateField("city", event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  required
                  value={address.state}
                  onChange={(event) => updateField("state", event.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="zip">ZIP code</Label>
                <Input
                  id="zip"
                  required
                  value={address.zip}
                  onChange={(event) => updateField("zip", event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  required
                  value={address.country}
                  onChange={(event) => updateField("country", event.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                type="tel"
                required
                value={address.phone}
                onChange={(event) => updateField("phone", event.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" size="lg">
              Continue to review
            </Button>
          </CardFooter>
        </Card>
      </form>
    </section>
  );
}
