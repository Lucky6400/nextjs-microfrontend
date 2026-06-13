import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getCompareList, toggleCompare } from "@repo/storage";
import { subscribeStorageChange } from "@repo/event-bus";
import { Button, Card, CardContent, CardHeader, CardTitle, Separator } from "@repo/ui";
import { getProductById } from "@/data/catalog";
import type { Product } from "@/data/products";
import { formatCurrency } from "@/lib/format";

export default function ComparePage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    function loadCompare(): void {
      const items = getCompareList()
        .map((id) => getProductById(id))
        .filter((product): product is Product => product !== undefined);
      setProducts(items);
    }
    loadCompare();
    return subscribeStorageChange((key) => {
      if (key.includes("compare")) {
        loadCompare();
      }
    });
  }, []);

  const specKeys = Array.from(
    new Set(products.flatMap((product) => Object.keys(product.specs)))
  );

  function removeFromCompare(productId: string): void {
    toggleCompare(productId);
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Compare</p>
        <h1 className="text-3xl font-bold tracking-tight">Product Comparison</h1>
        <p className="text-sm text-muted-foreground">
          Compare up to 4 products side by side. Add items from product pages.
        </p>
      </header>

      {products.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <p className="text-muted-foreground">Your compare list is empty.</p>
            <Link href="/products" className="mt-2 inline-block text-primary hover:underline">
              Browse products to compare
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr>
                  <th className="w-36 p-2 text-left font-medium text-muted-foreground" />
                  {products.map((product) => (
                    <th key={product.id} className="min-w-[180px] p-2 align-top">
                      <Card>
                        <CardContent className="space-y-2 p-3">
                          <div className="relative mx-auto aspect-square w-24 overflow-hidden rounded-md">
                            <Image
                              src={product.imageUrl}
                              alt={product.name}
                              fill
                              className="object-cover"
                              sizes="96px"
                            />
                          </div>
                          <Link
                            href={`/product/${product.slug}`}
                            className="line-clamp-2 text-left font-medium hover:text-primary"
                          >
                            {product.name}
                          </Link>
                          <p className="font-semibold">{formatCurrency(product.price)}</p>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="w-full text-destructive"
                            onClick={() => removeFromCompare(product.id)}
                          >
                            Remove
                          </Button>
                        </CardContent>
                      </Card>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="p-2 font-medium text-muted-foreground">Rating</td>
                  {products.map((product) => (
                    <td key={product.id} className="p-2">
                      ★ {product.rating.toFixed(1)} ({product.reviewCount})
                    </td>
                  ))}
                </tr>
                <tr className="border-t">
                  <td className="p-2 font-medium text-muted-foreground">Stock</td>
                  {products.map((product) => (
                    <td key={product.id} className="p-2">
                      {product.inStock ? "In stock" : "Out of stock"}
                    </td>
                  ))}
                </tr>
                {specKeys.map((key) => (
                  <tr key={key} className="border-t">
                    <td className="p-2 font-medium text-muted-foreground">{key}</td>
                    {products.map((product) => (
                      <td key={product.id} className="p-2">
                        {product.specs[key] ?? "—"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {products.length < 4 ? (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Add up to {4 - products.length} more product
                  {4 - products.length === 1 ? "" : "s"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Link href="/products" className="text-primary hover:underline">
                  Continue shopping
                </Link>
              </CardContent>
            </Card>
          ) : null}
        </div>
      )}

      <Separator />
      <p className="text-center text-xs text-muted-foreground">
        Maximum 4 products can be compared at once.
      </p>
    </div>
  );
}
