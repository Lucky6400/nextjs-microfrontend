import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getRecentlyViewed } from "@repo/storage";
import { subscribeStorageChange } from "@repo/event-bus";
import { buttonVariants, Card, CardContent, cn } from "@repo/ui";
import ProductCard from "@/components/ProductCard";
import SearchAutocomplete from "@/components/SearchAutocomplete";
import {
  categories,
  getDealProducts,
  getFeaturedProducts,
  getProductById,
} from "@/data/catalog";
import type { Product } from "@/data/products";

export default function HomePage() {
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);
  const bestsellers = getFeaturedProducts(8);
  const deals = getDealProducts().slice(0, 6);

  useEffect(() => {
    function loadRecent(): void {
      const ids = getRecentlyViewed();
      const items = ids
        .map((id) => getProductById(id))
        .filter((product): product is Product => product !== undefined);
      setRecentProducts(items);
    }
    loadRecent();
    return subscribeStorageChange((key) => {
      if (key.includes("recently-viewed")) {
        loadRecent();
      }
    });
  }, []);

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 px-8 py-14 text-white">
        <div className="relative z-10 mx-auto max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-100">
            Shop Microfrontend
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Discover premium tech, curated for you
          </h1>
          <p className="text-emerald-50">
            Browse thousands of products across audio, computing, gaming, and smart home — served
            from the <strong>shop</strong> remote on port 3001.
          </p>
          <div className="pt-2">
            <SearchAutocomplete placeholder="Search headphones, laptops, cameras…" />
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/products"
              className={cn(
                buttonVariants({ variant: "secondary" }),
                "bg-white text-emerald-800 hover:bg-emerald-50"
              )}
            >
              Shop all
            </Link>
            <Link
              href="/deals"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "border-white/40 bg-white/10 text-white hover:bg-white/20"
              )}
            >
              Today&apos;s deals
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Shop by category</h2>
            <p className="text-sm text-muted-foreground">Explore our top departments</p>
          </div>
          <Link href="/categories" className="text-sm font-medium text-primary hover:underline">
            View all
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.slice(0, 10).map((category) => (
            <Link key={category.id} href={`/category/${category.slug}`}>
              <Card className="overflow-hidden transition-shadow hover:shadow-md">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={category.imageUrl}
                    alt={category.name}
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </div>
                <CardContent className="p-3">
                  <p className="font-medium">{category.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {category.productCount} products
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Bestsellers</h2>
            <p className="text-sm text-muted-foreground">Top-rated picks loved by customers</p>
          </div>
          <Link href="/products?sort=rating-desc" className="text-sm font-medium text-primary hover:underline">
            See more
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-rose-200 bg-rose-50/50 p-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-rose-950">Deals of the day</h2>
            <p className="text-sm text-rose-800/80">Limited-time savings on popular items</p>
          </div>
          <Link href="/deals" className="text-sm font-medium text-rose-700 hover:underline">
            All deals
          </Link>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {deals.map((product) => (
            <div key={product.id} className="w-64 shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {recentProducts.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Recently viewed</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recentProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
