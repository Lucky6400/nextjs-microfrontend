import { FormEvent, useState } from "react";
import { generateId } from "@repo/storage";
import type { Address } from "@repo/types";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@repo/ui";
import { useAddresses } from "@/hooks/useAddresses";

const EMPTY_FORM: Omit<Address, "id"> = {
  label: "Home",
  fullName: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  zip: "",
  country: "US",
  phone: "",
  isDefault: false,
};

export default function AddressesPage() {
  const { addresses, saveAll } = useAddresses();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Address, "id">>(EMPTY_FORM);

  function resetForm(): void {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  function startEdit(address: Address): void {
    setEditingId(address.id);
    setForm({
      label: address.label,
      fullName: address.fullName,
      line1: address.line1,
      line2: address.line2 ?? "",
      city: address.city,
      state: address.state,
      zip: address.zip,
      country: address.country,
      phone: address.phone,
      isDefault: address.isDefault,
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const nextAddress: Address = {
      id: editingId ?? generateId("addr"),
      ...form,
      line2: form.line2 || undefined,
    };

    let next = editingId
      ? addresses.map((address) => (address.id === editingId ? nextAddress : address))
      : [...addresses, nextAddress];

    if (nextAddress.isDefault) {
      next = next.map((address) => ({
        ...address,
        isDefault: address.id === nextAddress.id,
      }));
    }

    saveAll(next);
    resetForm();
  }

  function removeAddress(id: string): void {
    saveAll(addresses.filter((address) => address.id !== id));
    if (editingId === id) resetForm();
  }

  function setDefault(id: string): void {
    saveAll(
      addresses.map((address) => ({
        ...address,
        isDefault: address.id === id,
      }))
    );
  }

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Account</p>
        <h1 className="text-3xl font-bold tracking-tight">Addresses</h1>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>{editingId ? "Edit Address" : "Add Address"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="address-label">Label</Label>
              <Input
                id="address-label"
                value={form.label}
                onChange={(event) => setForm({ ...form, label: event.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address-name">Full name</Label>
              <Input
                id="address-name"
                value={form.fullName}
                onChange={(event) => setForm({ ...form, fullName: event.target.value })}
                required
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="address-line1">Address line 1</Label>
              <Input
                id="address-line1"
                value={form.line1}
                onChange={(event) => setForm({ ...form, line1: event.target.value })}
                required
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="address-line2">Address line 2</Label>
              <Input
                id="address-line2"
                value={form.line2}
                onChange={(event) => setForm({ ...form, line2: event.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address-city">City</Label>
              <Input
                id="address-city"
                value={form.city}
                onChange={(event) => setForm({ ...form, city: event.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address-state">State</Label>
              <Input
                id="address-state"
                value={form.state}
                onChange={(event) => setForm({ ...form, state: event.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address-zip">ZIP</Label>
              <Input
                id="address-zip"
                value={form.zip}
                onChange={(event) => setForm({ ...form, zip: event.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address-phone">Phone</Label>
              <Input
                id="address-phone"
                value={form.phone}
                onChange={(event) => setForm({ ...form, phone: event.target.value })}
                required
              />
            </div>
            <label className="flex items-center gap-2 text-sm sm:col-span-2">
              <input
                type="checkbox"
                checked={form.isDefault}
                onChange={(event) => setForm({ ...form, isDefault: event.target.checked })}
              />
              Set as default address
            </label>
            <div className="flex gap-2 sm:col-span-2">
              <Button type="submit">{editingId ? "Update" : "Add"} Address</Button>
              {editingId ? (
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              ) : null}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {addresses.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No saved addresses yet.
            </CardContent>
          </Card>
        ) : (
          addresses.map((address) => (
            <Card key={address.id}>
              <CardContent className="flex flex-wrap items-start justify-between gap-4 pt-6">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{address.label}</p>
                    {address.isDefault ? (
                      <Badge className="border-emerald-200 bg-emerald-50 text-emerald-800">Default</Badge>
                    ) : null}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {address.fullName}
                    <br />
                    {address.line1}
                    {address.line2 ? `, ${address.line2}` : ""}
                    <br />
                    {address.city}, {address.state} {address.zip}
                    <br />
                    {address.phone}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {!address.isDefault ? (
                    <Button type="button" variant="outline" size="sm" onClick={() => setDefault(address.id)}>
                      Make Default
                    </Button>
                  ) : null}
                  <Button type="button" variant="outline" size="sm" onClick={() => startEdit(address)}>
                    Edit
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                    onClick={() => removeAddress(address.id)}
                  >
                    Delete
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
