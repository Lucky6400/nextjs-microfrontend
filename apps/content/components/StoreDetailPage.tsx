import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import { getStoreById, getStoreBySlug } from "@/data/stores";

type StoreDetailPageProps = {
  storeId?: string;
  storeSlug?: string;
};

export default function StoreDetailPage({ storeId, storeSlug }: StoreDetailPageProps) {
  const store =
    (storeId ? getStoreById(storeId) : undefined) ??
    (storeSlug ? getStoreBySlug(storeSlug) : undefined);

  if (!store) {
    return (
      <section className="mx-auto max-w-3xl">
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            Store not found. Provide a valid <strong>storeId</strong> or <strong>storeSlug</strong> prop.
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <div className="relative h-56 w-full overflow-hidden rounded-lg">
        <Image src={store.imageUrl} alt={store.name} fill className="object-cover" sizes="768px" />
      </div>

      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Store Detail</p>
        <h1 className="text-3xl font-bold tracking-tight">{store.name}</h1>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Location & Hours</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            {store.address}
            <br />
            {store.city}, {store.state} {store.zip}
          </p>
          <p>
            <span className="font-medium text-foreground">Phone:</span> {store.phone}
          </p>
          <p>
            <span className="font-medium text-foreground">Hours:</span> {store.hours}
          </p>
          <p className="pt-2">
            This location offers in-store pickup, personal styling appointments, and seasonal workshops.
            Parking is available in the adjacent garage—validate your ticket at checkout for two hours free.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
