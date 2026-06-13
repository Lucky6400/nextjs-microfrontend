import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import SearchAutocomplete from "@/components/SearchAutocomplete";
import { Card, CardContent } from "@repo/ui";
import { searchProducts } from "@/data/catalog";

type SearchPageProps = {
  query: string;
};

export default function SearchPage({ query }: SearchPageProps) {
  const trimmed = query.trim();
  const results = trimmed ? searchProducts(trimmed) : [];

  return (
    <div className="space-y-6">
      <header className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Search</p>
          <h1 className="text-3xl font-bold tracking-tight">
            {trimmed ? `Results for “${trimmed}”` : "Search products"}
          </h1>
          {trimmed ? (
            <p className="text-sm text-muted-foreground">{results.length} matches</p>
          ) : (
            <p className="text-sm text-muted-foreground">Enter a query to find products.</p>
          )}
        </div>
        <SearchAutocomplete placeholder="Refine your search…" />
      </header>

      {!trimmed ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            Start typing above to search our catalog.
          </CardContent>
        </Card>
      ) : results.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No products found for &ldquo;{trimmed}&rdquo;.</p>
            <Link href="/products" className="mt-2 inline-block text-primary hover:underline">
              Browse all products
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
