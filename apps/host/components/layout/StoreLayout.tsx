import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Badge, buttonVariants, cn } from "@repo/ui";
import CookieConsent from "@/components/CookieConsent";
import FederatedPage from "@/components/FederatedPage";
import { useStorageCount } from "@/hooks/useStorageCount";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const SearchAutocomplete = createRemoteComponent(() => import("shop/SearchAutocomplete"));
const MiniCart = createRemoteComponent(() => import("cart/MiniCart"));
const SupportChatWidget = createRemoteComponent(() => import("content/SupportChatWidget"));

type StoreLayoutProps = {
  children: ReactNode;
};

const NAV_LINKS = [
  { href: "/", label: "Shop" },
  { href: "/deals", label: "Deals" },
  { href: "/stores", label: "Stores" },
  { href: "/help", label: "Help" },
] as const;

function CountBadge({ count }: { count: number }) {
  if (count <= 0) {
    return null;
  }
  return (
    <Badge className="ml-1.5 h-5 min-w-5 justify-center rounded-full px-1.5 text-[10px]">
      {count > 99 ? "99+" : count}
    </Badge>
  );
}

export default function StoreLayout({ children }: StoreLayoutProps) {
  const router = useRouter();
  const cartCount = useStorageCount("cart");
  const wishlistCount = useStorageCount("wishlist");

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="text-xl font-bold tracking-tight text-primary">
              Meridian
            </Link>
            <nav className="hidden items-center gap-1 sm:flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "sm" }),
                    router.pathname === link.href && "bg-accent text-accent-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <Link
                href="/wishlist"
                className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "relative")}
              >
                Wishlist
                <CountBadge count={wishlistCount} />
              </Link>
              <Link
                href="/cart"
                className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "relative")}
              >
                Cart
                <CountBadge count={cartCount} />
              </Link>
              <Link href="/account" className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}>
                Account
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <FederatedPage
                component={SearchAutocomplete}
                label="shop/SearchAutocomplete"
                fallback={<div className="h-10 animate-pulse rounded-md bg-muted" />}
              />
            </div>
            <FederatedPage
              component={MiniCart}
              label="cart/MiniCart"
              fallback={<div className="h-10 w-24 animate-pulse rounded-md bg-muted" />}
            />
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="relative border-t border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <p className="font-semibold">Meridian</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Module Federation storefront shell on port 3000.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold">Support</p>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                <li>
                  <Link href="/help" className="hover:text-foreground">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/developers" className="hover:text-foreground">
                    Architecture
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold">Policies</p>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                <li>
                  <Link href="/privacy" className="hover:text-foreground">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-foreground">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="/returns-policy" className="hover:text-foreground">
                    Returns
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <FederatedPage
          component={SupportChatWidget}
          label="content/SupportChatWidget"
          fallback={null}
        />
      </footer>

      <CookieConsent />
    </div>
  );
}
