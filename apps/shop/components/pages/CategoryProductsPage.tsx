import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { Card, CardContent } from "@repo/ui";
import { filterProducts, getCategoryBySlug } from "@/data/catalog";

type CategoryProductsPageProps = {
  slug: string;
};

export default function CategoryProductsPage({ slug }: CategoryProductsPageProps) {
  const category = getCategoryBySlug(slug);
  const products = category
    ? filterProducts({ categoryId: category.id, sort: "rating-desc" })
    : [];

  if (!category) {
    return (
      <Card>
        <CardContent className="py-16 text-center">
          <h1 className="text-xl font-semibold">Category not found</h1>
          <p className="mt-2 text-muted-foreground">
            No category matches &ldquo;{slug}&rdquo;.
          </p>
          <Link href="/categories" className="mt-4 inline-block text-primary hover:underline">
            View all categories
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span className="mx-1">/</span>
        <Link href="/categories" className="hover:text-primary">
          Categories
        </Link>
        <span className="mx-1">/</span>
        <span className="text-foreground">{category.name}</span>
      </nav>

      <header>
        <h1 className="text-3xl font-bold tracking-tight">{category.name}</h1>
        <p className="mt-1 text-muted-foreground">{category.description}</p>
        <p className="text-sm text-muted-foreground">{products.length} products</p>
      </header>

      {products.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            No products in this category yet.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
