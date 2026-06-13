import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import { useAuth } from "@/hooks/useAuth";
import { useAddresses } from "@/hooks/useAddresses";
import { usePaymentMethods } from "@/hooks/usePaymentMethods";
import { useWishlist } from "@/hooks/useWishlist";

export default function AccountDashboard() {
  const { session, logout } = useAuth();
  const { addresses } = useAddresses();
  const { methods } = usePaymentMethods();
  const { items } = useWishlist();

  if (!session) {
    return (
      <Card>
        <CardContent className="py-10 text-center text-muted-foreground">
          Sign in to view your account dashboard.
        </CardContent>
      </Card>
    );
  }

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Account</p>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {session.user.name}</h1>
          <p className="text-sm text-muted-foreground">{session.user.email}</p>
        </div>
        <Button type="button" variant="outline" onClick={logout}>
          Sign Out
        </Button>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Loyalty Points</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{session.user.loyaltyPoints.toLocaleString()}</p>
            <Badge className="mt-2 border-emerald-200 bg-emerald-50 text-emerald-800">Gold Member</Badge>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Saved Addresses</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{addresses.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{methods.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Wishlist Items</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{items.length}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Member Since</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          {new Date(session.createdAt).toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </CardContent>
      </Card>
    </section>
  );
}
