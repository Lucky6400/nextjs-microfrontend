import Link from "next/link";
import { getAuth } from "@repo/storage";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  buttonVariants,
  cn,
} from "@repo/ui";

function goToShipping(): void {
  window.location.href = "/checkout/shipping";
}

export default function GuestCheckoutGate() {
  const session = typeof window !== "undefined" ? getAuth() : null;

  return (
    <section className="mx-auto max-w-lg space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Checkout Microfrontend</p>
        <h1 className="text-3xl font-bold tracking-tight">Checkout</h1>
        <p className="text-sm text-muted-foreground">
          Served from the <strong>checkout</strong> remote on port 3003.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>{session ? `Welcome back, ${session.user.name}` : "Continue to checkout"}</CardTitle>
          <CardDescription>
            {session
              ? "Your account details will be used for this order."
              : "Sign in for faster checkout or continue as a guest."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          {session ? (
            <p>Signed in as {session.user.email}</p>
          ) : (
            <p>Guest checkout lets you complete your purchase without creating an account.</p>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-3 sm:flex-row">
          <Button type="button" className="w-full sm:flex-1" size="lg" onClick={goToShipping}>
            {session ? "Continue to shipping" : "Continue as guest"}
          </Button>
          {!session ? (
            <Link
              href="/login"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full sm:flex-1")}
            >
              Sign in
            </Link>
          ) : null}
        </CardFooter>
      </Card>
    </section>
  );
}
