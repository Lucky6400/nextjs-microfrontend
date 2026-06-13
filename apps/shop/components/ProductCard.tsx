import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { addToCart, isInWishlist, toggleWishlist } from "@repo/storage";
import { subscribeWishlistUpdated } from "@repo/event-bus";
import { Badge, Button, Card, CardContent, CardFooter } from "@repo/ui";
import type { Product } from "@/data/products";
import { formatCurrency } from "@/lib/format";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setWishlisted(isInWishlist(product.id));
    return subscribeWishlistUpdated(() => {
      setWishlisted(isInWishlist(product.id));
    });
  }, [product.id]);

  function handleAddToCart(): void {
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  }

  function handleToggleWishlist(): void {
    const next = toggleWishlist({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
    });
    setWishlisted(next);
  }

  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round((1 - product.price / product.compareAtPrice) * 100)
      : null;

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <Link href={`/product/${product.slug}`} className="relative block aspect-square overflow-hidden">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover transition-transform hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {product.isDeal && discount ? (
          <Badge className="absolute left-2 top-2 border-rose-200 bg-rose-50 text-rose-800">
            -{discount}%
          </Badge>
        ) : null}
        {!product.inStock ? (
          <Badge className="absolute right-2 top-2 bg-secondary text-secondary-foreground">
            Out of stock
          </Badge>
        ) : null}
      </Link>
      <CardContent className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/product/${product.slug}`} className="hover:text-primary">
            <h3 className="line-clamp-2 font-medium leading-snug">{product.name}</h3>
          </Link>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="shrink-0 text-rose-500 hover:text-rose-600"
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            onClick={handleToggleWishlist}
          >
            {wishlisted ? "♥" : "♡"}
          </Button>
        </div>
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        <div className="mt-auto flex items-center gap-2">
          <span className="text-lg font-semibold">{formatCurrency(product.price)}</span>
          {product.compareAtPrice ? (
            <span className="text-sm text-muted-foreground line-through">
              {formatCurrency(product.compareAtPrice)}
            </span>
          ) : null}
        </div>
        <p className="text-xs text-muted-foreground">
          ★ {product.rating.toFixed(1)} ({product.reviewCount.toLocaleString()} reviews)
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          type="button"
          className="w-full"
          disabled={!product.inStock}
          onClick={handleAddToCart}
        >
          {added ? "Added!" : product.inStock ? "Add to cart" : "Unavailable"}
        </Button>
      </CardFooter>
    </Card>
  );
}
