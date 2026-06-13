import Head from "next/head";
import Link from "next/link";
import { Badge, Card, CardContent, CardHeader, CardTitle, buttonVariants, cn } from "@repo/ui";

const REMOTES = [
  { name: "shop", port: 3001, role: "Catalog, search, deals, compare" },
  { name: "cart", port: 3002, role: "Cart page, mini-cart, promos" },
  { name: "checkout", port: 3003, role: "Checkout flow & receipts" },
  { name: "reviews", port: 3004, role: "Ratings & product reviews" },
  { name: "account", port: 3005, role: "Auth, profile, wishlist" },
  { name: "orders", port: 3006, role: "Orders, tracking, returns" },
  { name: "content", port: 3007, role: "CMS pages & support chat" },
] as const;

export default function DevelopersPage() {
  return (
    <>
      <Head>
        <title>Architecture | Meridian</title>
      </Head>
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
        <header className="space-y-2">
          <Badge className="bg-secondary text-secondary-foreground">Host-only</Badge>
          <h1 className="text-3xl font-bold tracking-tight">Module Federation Architecture</h1>
          <p className="max-w-2xl text-muted-foreground">
            The host shell on port 3000 composes seven independently deployed remotes. Shared
            state flows through <code className="text-sm">@repo/storage</code> and{" "}
            <code className="text-sm">@repo/event-bus</code>.
          </p>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Runtime topology</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-xs leading-relaxed text-emerald-300">
{`                    ┌─────────────────────────────────────┐
                    │           HOST (port 3000)          │
                    │  StoreLayout · routing · MF shell   │
                    └─────────────────┬───────────────────┘
                                      │
        ┌─────────────┬───────────────┼───────────────┬─────────────┐
        │             │               │               │             │
        ▼             ▼               ▼               ▼             ▼
   ┌─────────┐   ┌─────────┐    ┌──────────┐    ┌─────────┐   ┌─────────┐
   │  SHOP   │   │  CART   │    │ CHECKOUT │    │ REVIEWS │   │ ACCOUNT │
   │  :3001  │   │  :3002  │    │  :3003   │    │  :3004  │   │  :3005  │
   └─────────┘   └─────────┘    └──────────┘    └─────────┘   └─────────┘
        │             │               │               │             │
        └─────────────┴───────────────┼───────────────┴─────────────┘
                                      │
                              ┌───────┴───────┐
                              ▼               ▼
                        ┌──────────┐    ┌──────────┐
                        │  ORDERS  │    │ CONTENT  │
                        │  :3006   │    │  :3007   │
                        └──────────┘    └──────────┘

  Shared packages: @repo/ui · @repo/types · @repo/storage · @repo/event-bus`}
            </pre>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REMOTES.map((remote) => (
            <Card key={remote.name}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  {remote.name}
                  <span className="ml-2 font-mono text-sm font-normal text-muted-foreground">
                    :{remote.port}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{remote.role}</p>
              </CardContent>
            </Card>
          ))}
          <Card className="border-primary/30 bg-primary/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">
                host
                <span className="ml-2 font-mono text-sm font-normal text-muted-foreground">
                  :3000
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Shell, navigation, federated routing, cookie consent
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="flex gap-3">
          <Link href="/" className={cn(buttonVariants())}>
            Back to shop
          </Link>
          <Link href="/help" className={cn(buttonVariants({ variant: "outline" }))}>
            Help center
          </Link>
        </div>
      </div>
    </>
  );
}
