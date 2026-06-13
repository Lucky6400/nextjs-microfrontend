import type { Brand, Category, Product } from "@repo/types";

import { brands } from "./brands";
import { categories } from "./categories";
import { products } from "./products";

export type ProductSortOption =
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "name-asc"
  | "name-desc"
  | "reviews-desc";

export type ProductFilters = {
  minPrice?: number;
  maxPrice?: number;
  brandId?: string;
  categoryId?: string;
  inStock?: boolean;
  sort?: ProductSortOption;
  query?: string;
};

const SORT_COMPARATORS: Record<
  ProductSortOption,
  (a: Product, b: Product) => number
> = {
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  "rating-desc": (a, b) => b.rating - a.rating,
  "name-asc": (a, b) => a.name.localeCompare(b.name),
  "name-desc": (a, b) => b.name.localeCompare(a.name),
  "reviews-desc": (a, b) => b.reviewCount - a.reviewCount,
};

function sortProducts(items: Product[], sort: ProductSortOption): Product[] {
  return [...items].sort(SORT_COMPARATORS[sort]);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((product) => product.categoryId === categoryId);
}

export function searchProducts(query: string): Product[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [];
  }

  return products.filter((product) => {
    const haystack = [
      product.name,
      product.description,
      product.longDescription,
      product.sku,
      ...product.tags,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

export function getDealProducts(): Product[] {
  return products.filter((product) => product.isDeal === true);
}

export function getFeaturedProducts(limit = 8): Product[] {
  return products
    .filter((product) => product.rating >= 4.6 && product.reviewCount >= 500)
    .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
    .slice(0, limit);
}

export function getBrandById(id: string): Brand | undefined {
  return brands.find((brand) => brand.id === id);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function filterProducts(filters: ProductFilters = {}): Product[] {
  let result = [...products];

  if (filters.minPrice !== undefined) {
    result = result.filter((product) => product.price >= filters.minPrice!);
  }

  if (filters.maxPrice !== undefined) {
    result = result.filter((product) => product.price <= filters.maxPrice!);
  }

  if (filters.brandId) {
    result = result.filter((product) => product.brandId === filters.brandId);
  }

  if (filters.categoryId) {
    result = result.filter(
      (product) => product.categoryId === filters.categoryId,
    );
  }

  if (filters.inStock !== undefined) {
    result = result.filter((product) => product.inStock === filters.inStock);
  }

  if (filters.query) {
    const matchingIds = new Set(
      searchProducts(filters.query).map((product) => product.id),
    );
    result = result.filter((product) => matchingIds.has(product.id));
  }

  if (filters.sort) {
    result = sortProducts(result, filters.sort);
  }

  return result;
}

export { brands, categories, products };
