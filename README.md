# Meridian Market — Module Federation Ecommerce Platform

A portfolio-grade, statically functional ecommerce storefront composed at **runtime** from **8 independent Module Federation remotes** via [`@module-federation/nextjs-mf`](https://www.npmjs.com/package/@module-federation/nextjs-mf).

**Brand:** Meridian Market — a demo DTC storefront with full purchase lifecycle, no backend required.

---

## Architecture

| App | Port | Domain |
|-----|------|--------|
| **host** | 3000 | Shell — routing, layout, composition |
| **shop** | 3001 | Catalog, search, deals, compare |
| **cart** | 3002 | Mini cart, cart page, promo codes |
| **checkout** | 3003 | Guest checkout, shipping, payment |
| **reviews** | 3004 | Product reviews & ratings |
| **account** | 3005 | Auth, profile, wishlist, settings |
| **orders** | 3006 | Order history, tracking, returns |
| **content** | 3007 | About, FAQ, policies, stores, support chat |

### Shared packages

| Package | Purpose |
|---------|---------|
| `@repo/types` | Domain types & storage key constants |
| `@repo/storage` | Typed localStorage/sessionStorage adapters |
| `@repo/event-bus` | Cross-MFE CustomEvent sync |
| `@repo/ui` | Shared UI components (shadcn-style) |
| `@repo/design-tokens` | Tailwind preset & CSS variables |

```mermaid
flowchart LR
    host[host :3000] --> shop[shop :3001]
    host --> cart[cart :3002]
    host --> checkout[checkout :3003]
    host --> reviews[reviews :3004]
    host --> account[account :3005]
    host --> orders[orders :3006]
    host --> content[content :3007]
```

---

## Quick start

```bash
pnpm install
pnpm dev
```

Open **http://localhost:3000** — the host loads all remotes at runtime.

| URL | Description |
|-----|-------------|
| http://localhost:3000 | Full storefront |
| http://localhost:3000/developers | MF architecture map |
| http://localhost:3001–3007 | Standalone remote previews |

---

## Demo walkthrough

1. Browse **Products** or **Deals** — filter by brand, price, stock
2. Open a product — read reviews, add to cart, toggle wishlist
3. Apply promo code **SAVE10**, **WELCOME15**, or **FREESHIP** in cart
4. **Guest checkout** → shipping → review → mock payment
5. View **payment success** → track order → initiate **return**

All state persists in **localStorage** / **sessionStorage**.

---

## Route map (host)

### Catalog (`shop`)
`/`, `/products`, `/products/[slug]`, `/categories`, `/categories/[slug]`, `/search`, `/deals`, `/compare`

### Cart (`cart`)
`/cart` + header MiniCart widget

### Checkout (`checkout`)
`/checkout`, `/checkout/shipping`, `/checkout/review`, `/payment`, `/payment/success`, `/payment/[orderId]`

### Account (`account`)
`/login`, `/register`, `/account`, `/account/addresses`, `/account/payment-methods`, `/wishlist`, `/settings`

### Orders (`orders`)
`/orders`, `/orders/[id]`, `/orders/track`, `/orders/[id]/track`, `/returns`, `/returns/new`, `/returns/[id]`

### Content (`content`)
`/about`, `/contact`, `/faq`, `/help`, `/shipping-policy`, `/returns-policy`, `/privacy`, `/terms`, `/stores`, `/stores/[slug]`, `/newsletter`

---

## Build

Build remotes first, then host:

```bash
pnpm build
```

Production remote URLs:

```bash
SHOP_URL=https://shop.example.com \
CART_URL=https://cart.example.com \
CHECKOUT_URL=https://checkout.example.com \
REVIEWS_URL=https://reviews.example.com \
ACCOUNT_URL=https://account.example.com \
ORDERS_URL=https://orders.example.com \
CONTENT_URL=https://content.example.com \
pnpm --filter host build
```

---

## Quality gates

```bash
pnpm lint       # ESLint, no-explicit-any enforced
pnpm typecheck  # strict TypeScript across all apps
pnpm build      # production build all 9 apps
```

---

## Tech stack

| Package | Version |
|---------|---------|
| `next` | 14.2.13 (Pages Router) |
| `@module-federation/nextjs-mf` | 8.8.66 |
| `webpack` | 5.105.3 |
| `react` / `react-dom` | 18.3.1 |
| `pnpm` | 9.15.4 |

**Why not Next.js 16?** Module Federation requires Webpack + Pages Router. See [Module Federation maintenance mode](https://github.com/module-federation/core/issues/3153).

---

## Storage keys

| Key | Storage | Data |
|-----|---------|------|
| `meridian:cart` | localStorage | Cart items |
| `meridian:wishlist` | localStorage | Wishlist |
| `meridian:orders` | localStorage | Orders |
| `meridian:returns` | localStorage | Return requests |
| `meridian:auth` | localStorage | Mock session |
| `meridian:checkout-draft` | sessionStorage | Checkout progress |

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Remote offline | Ensure all 8 servers running (`pnpm dev`) |
| Hydration error | Federated pages use client-only loading |
| Unstyled / broken federated UI | Host `tailwind.config.ts` must scan all `../shop/components/**`, `../cart/components/**`, etc. so utilities exist in host CSS |
| Remote CSS not applied | Restart dev after tailwind config changes (`pnpm dev`) |
| `Can't resolve 'shop/...'` at build | Host uses webpack externals for SSR; remotes must be built first |
| `NEXT_PRIVATE_LOCAL_WEBPACK` | Required in all app dev/build scripts |

---

## References

- [Module Federation docs](https://module-federation.io/)
- [modular-game-store](https://github.com/rrambul/modular-game-store) — MF ecommerce reference
- [Official nextjs-csr example](https://github.com/module-federation/module-federation-examples/tree/master/nextjs-csr)
