import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import { stores } from "@/data/stores";

export default function StoreLocatorPage() {
  return (
    <section className="mx-auto max-w-5xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Store Locator</p>
        <h1 className="text-3xl font-bold tracking-tight">Find a Meridian Store</h1>
        <p className="text-sm text-muted-foreground">
          Visit one of our {stores.length} retail locations for in-person shopping, pickups, and events.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stores.map((store) => (
          <Card key={store.id} className="overflow-hidden">
            <div className="relative h-40 w-full">
              <Image src={store.imageUrl} alt={store.name} fill className="object-cover" sizes="400px" />
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{store.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm text-muted-foreground">
              <p>
                {store.address}
                <br />
                {store.city}, {store.state} {store.zip}
              </p>
              <p>{store.phone}</p>
              <p>{store.hours}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
