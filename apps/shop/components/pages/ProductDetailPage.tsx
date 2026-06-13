import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  addRecentlyViewed,
  addToCart,
  isInWishlist,
  toggleCompare,
  toggleWishlist,
} from "@repo/storage";
import { subscribeWishlistUpdated } from "@repo/event-bus";
import {
  Badge,
  Button,
  Card,
  CardContent,
  Separator,
  buttonVariants,
  cn,
} from "@repo/ui";
import {
  categories,
  getBrandById,
  getProductBySlug,
} from "@/data/catalog";
import { formatCurrency } from "@/lib/format";

type ProductDetailPageProps = {
  slug: string;
};

export default function ProductDetailPage({ slug }: ProductDetailPageProps) {
  const product = getProductBySlug(slug);
  const [selectedImage, setSelectedImage] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
      setWishlisted(isInWishlist(product.id));
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    return subscribeWishlistUpdated(() => {
      setWishlisted(isInWishlist(product.id));
    });
  }, [product]);

  if (!product) {
    return (
      <Card>
        <CardContent className="py-16 text-center">
          <h1 className="text-xl font-semibold">Product not found</h1>
          <p className="mt-2 text-muted-foreground">
            We couldn&apos;t find a product with slug &ldquo;{slug}&rdquo;.
          </p>
          <Link href="/products" className={cn(buttonVariants(), "mt-4 inline-flex")}>
            Back to products
          </Link>
        </CardContent>
      </Card>
    );
  }

  const item = product;
  const category = categories.find((entry) => entry.id === item.categoryId);
  const brand = getBrandById(item.brandId);
  const images = item.images.length > 0 ? item.images : [item.imageUrl];

  function handleAddToCart(): void {
    addToCart({
      productId: item.id,
      slug: item.slug,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  }

  function handleToggleWishlist(): void {
    const next = toggleWishlist({
      productId: item.id,
      slug: item.slug,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl,
    });
    setWishlisted(next);
  }

  function handleCompare(): void {
    toggleCompare(item.id);
  }

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/categories" className="hover:text-primary">
              Categories
            </Link>
          </li>
          {category ? (
            <>
              <li aria-hidden>/</li>
              <li>
                <Link href={`/category/${category.slug}`} className="hover:text-primary">
                  {category.name}
                </Link>
              </li>
            </>
          ) : null}
          <li aria-hidden>/</li>
          <li className="font-medium text-foreground">{item.name}</li>
        </ol>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="relative aspect-square overflow-hidden rounded-xl border bg-muted">
            <Image
              src={images[selectedImage] ?? item.imageUrl}
              alt={item.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
          {images.length > 1 ? (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-md border-2 ${
                    index === selectedImage ? "border-primary" : "border-transparent"
                  }`}
                >
                  <Image src={image} alt="" fill className="object-cover" sizes="64px" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {brand ? <Badge className="bg-secondary">{brand.name}</Badge> : null}
            {item.isDeal ? (
              <Badge className="border-rose-200 bg-rose-50 text-rose-800">Deal</Badge>
            ) : null}
            {!item.inStock ? <Badge>Out of stock</Badge> : null}
          </div>
          <h1 className="text-3xl font-bold tracking-tight">{item.name}</h1>
          <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold">{formatCurrency(item.price)}</span>
            {item.compareAtPrice ? (
              <span className="text-lg text-muted-foreground line-through">
                {formatCurrency(item.compareAtPrice)}
              </span>
            ) : null}
          </div>
          <p className="text-sm">
            ★ {item.rating.toFixed(1)} · {item.reviewCount.toLocaleString()} reviews
          </p>
          <p className="text-muted-foreground">{item.longDescription}</p>
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <Badge key={tag} className="font-normal text-muted-foreground">
                {tag}
              </Badge>
            ))}
          </div>
          <Separator />
          <div className="flex flex-wrap gap-3">
            <Button type="button" size="lg" disabled={!item.inStock} onClick={handleAddToCart}>
              {added ? "Added to cart!" : item.inStock ? "Add to cart" : "Out of stock"}
            </Button>
            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={handleToggleWishlist}
            >
              {wishlisted ? "♥ Wishlisted" : "♡ Add to wishlist"}
            </Button>
            <Button type="button" size="lg" variant="ghost" onClick={handleCompare}>
              Compare
            </Button>
          </div>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <h2 className="mb-4 text-xl font-semibold">Specifications</h2>
          <dl className="grid gap-3 sm:grid-cols-2">
            {Object.entries(item.specs).map(([key, value]) => (
              <div key={key} className="flex justify-between gap-4 border-b pb-2 text-sm">
                <dt className="text-muted-foreground">{key}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
