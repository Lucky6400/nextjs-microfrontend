import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function ProductList() {
  return (
    <section className="space-y-4">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
          Shop Microfrontend
        </p>
        <h2 className="text-2xl font-bold text-emerald-950">Product Catalog</h2>
        <p className="text-sm text-slate-600">
          This component is served from the <strong>shop</strong> remote on port 3001.
        </p>
      </header>
      <div className="grid gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
