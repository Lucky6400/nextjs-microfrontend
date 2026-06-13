import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { Card, CardContent } from "@repo/ui";
import { getDealProducts } from "@/data/catalog";

export default function DealsPage() {
  const deals = getDealProducts();

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 to-orange-50 p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-rose-700">Savings</p>
        <h1 className="text-3xl font-bold tracking-tight text-rose-950">Today&apos;s Deals</h1>
        <p className="text-sm text-rose-800/80">
          {deals.length} products on sale — limited-time offers across the store.
        </p>
      </header>

      {deals.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            No active deals right now. Check back soon!
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {deals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <p className="text-center text-sm text-muted-foreground">
        <Link href="/products" className="text-primary hover:underline">
          Shop full catalog
        </Link>
      </p>
    </div>
  );
}
