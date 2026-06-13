import { useMemo, useState } from "react";
import Link from "next/link";
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label, Separator } from "@repo/ui";
import ProductCard from "@/components/ProductCard";
import SearchAutocomplete from "@/components/SearchAutocomplete";
import { brands, filterProducts, type ProductFilters, type ProductSortOption } from "@/data/catalog";

const SORT_OPTIONS: { value: ProductSortOption; label: string }[] = [
  { value: "rating-desc", label: "Highest rated" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name-asc", label: "Name: A–Z" },
  { value: "reviews-desc", label: "Most reviews" },
];

export default function ProductsPage() {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [brandId, setBrandId] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<ProductSortOption>("rating-desc");

  const filters = useMemo((): ProductFilters => {
    const result: ProductFilters = { sort };
    const min = Number.parseFloat(minPrice);
    const max = Number.parseFloat(maxPrice);
    if (!Number.isNaN(min) && minPrice !== "") result.minPrice = min;
    if (!Number.isNaN(max) && maxPrice !== "") result.maxPrice = max;
    if (brandId) result.brandId = brandId;
    if (inStockOnly) result.inStock = true;
    return result;
  }, [minPrice, maxPrice, brandId, inStockOnly, sort]);

  const products = useMemo(() => filterProducts(filters), [filters]);

  function resetFilters(): void {
    setMinPrice("");
    setMaxPrice("");
    setBrandId("");
    setInStockOnly(false);
    setSort("rating-desc");
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Catalog</p>
          <h1 className="text-3xl font-bold tracking-tight">All Products</h1>
          <p className="text-sm text-muted-foreground">{products.length} items</p>
        </div>
        <SearchAutocomplete />
      </header>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-lg">Filters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="min-price">Min price</Label>
              <Input
                id="min-price"
                type="number"
                min={0}
                step={0.01}
                placeholder="0"
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="max-price">Max price</Label>
              <Input
                id="max-price"
                type="number"
                min={0}
                step={0.01}
                placeholder="Any"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="brand">Brand</Label>
              <select
                id="brand"
                value={brandId}
                onChange={(event) => setBrandId(event.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">All brands</option>
                {brands.map((brand) => (
                  <option key={brand.id} value={brand.id}>
                    {brand.name}
                  </option>
                ))}
              </select>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(event) => setInStockOnly(event.target.checked)}
                className="rounded border-input"
              />
              In stock only
            </label>
            <Separator />
            <div className="space-y-2">
              <Label htmlFor="sort">Sort by</Label>
              <select
                id="sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as ProductSortOption)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <Button type="button" variant="outline" className="w-full" onClick={resetFilters}>
              Reset filters
            </Button>
          </CardContent>
        </Card>

        {products.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center text-muted-foreground">
              No products match your filters.{" "}
              <button type="button" className="text-primary underline" onClick={resetFilters}>
                Clear filters
              </button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      <p className="text-center text-sm text-muted-foreground">
        <Link href="/categories" className="text-primary hover:underline">
          Browse by category
        </Link>
        {" · "}
        <Link href="/deals" className="text-primary hover:underline">
          View deals
        </Link>
      </p>
    </div>
  );
}
