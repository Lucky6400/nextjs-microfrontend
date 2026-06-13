import { useEffect, useRef, useState } from "react";
import { Input } from "@repo/ui";
import { searchProducts } from "@/data/catalog";
import type { Product } from "@/data/products";

type SearchAutocompleteProps = {
  placeholder?: string;
  onSelect?: (product: Product) => void;
};

function navigateToSearch(query: string): void {
  window.location.href = `/search?q=${encodeURIComponent(query)}`;
}

function navigateToProduct(slug: string): void {
  window.location.href = `/product/${slug}`;
}

export default function SearchAutocomplete({
  placeholder = "Search products…",
  onSelect,
}: SearchAutocompleteProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const suggestions = query.trim().length >= 2 ? searchProducts(query).slice(0, 6) : [];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent): void {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function selectProduct(product: Product): void {
    setQuery("");
    setOpen(false);
    setActiveIndex(-1);
    if (onSelect) {
      onSelect(product);
    } else {
      navigateToProduct(product.slug);
    }
  }

  function handleSubmit(event: React.FormEvent): void {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      selectProduct(suggestions[activeIndex]);
      return;
    }
    navigateToSearch(trimmed);
    setOpen(false);
  }

  function handleKeyDown(event: React.KeyboardEvent): void {
    if (!open || suggestions.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (event.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    }
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <form onSubmit={handleSubmit}>
        <Input
          type="search"
          value={query}
          placeholder={placeholder}
          aria-label="Search products"
          aria-expanded={open && suggestions.length > 0}
          aria-autocomplete="list"
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
        />
      </form>
      {open && suggestions.length > 0 ? (
        <ul
          role="listbox"
          className="absolute z-50 mt-1 w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md"
        >
          {suggestions.map((product, index) => (
            <li key={product.id} role="option" aria-selected={index === activeIndex}>
              <button
                type="button"
                className={`flex w-full flex-col gap-0.5 px-3 py-2 text-left text-sm hover:bg-accent ${
                  index === activeIndex ? "bg-accent" : ""
                }`}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectProduct(product)}
              >
                <span className="font-medium">{product.name}</span>
                <span className="text-xs text-muted-foreground">{product.sku}</span>
              </button>
            </li>
          ))}
          <li>
            <button
              type="button"
              className="w-full border-t px-3 py-2 text-left text-sm text-primary hover:bg-accent"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                navigateToSearch(query.trim());
                setOpen(false);
              }}
            >
              View all results for &ldquo;{query.trim()}&rdquo;
            </button>
          </li>
        </ul>
      ) : null}
    </div>
  );
}
