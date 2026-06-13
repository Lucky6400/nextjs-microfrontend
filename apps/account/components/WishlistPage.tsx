import Image from "next/image";
import { addToCart } from "@repo/storage";
import { Button, Card, CardContent } from "@repo/ui";
import { useWishlist } from "@/hooks/useWishlist";

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
}

export default function WishlistPage() {
  const { items } = useWishlist();

  function handleAddToCart(productId: string): void {
    const item = items.find((wishlistItem) => wishlistItem.productId === productId);
    if (!item) return;

    addToCart({
      productId: item.productId,
      slug: item.slug,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl,
    });
  }

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Account</p>
        <h1 className="text-3xl font-bold tracking-tight">Wishlist</h1>
        <p className="text-sm text-muted-foreground">
          {items.length} saved {items.length === 1 ? "item" : "items"}
        </p>
      </header>

      {items.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            Your wishlist is empty. Save products while browsing the shop.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <Card key={item.productId}>
              <CardContent className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md border">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{formatCurrency(item.price)}</p>
                  <p className="text-xs text-muted-foreground">
                    Added {new Date(item.addedAt).toLocaleDateString()}
                  </p>
                </div>
                <Button type="button" onClick={() => handleAddToCart(item.productId)}>
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
