import { FormEvent, useState } from "react";
import { STORAGE_KEYS } from "@repo/types";
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label } from "@repo/ui";

function saveNewsletterEmail(email: string): void {
  if (typeof window === "undefined") return;
  const existing = localStorage.getItem(STORAGE_KEYS.newsletter);
  const list: string[] = existing ? (JSON.parse(existing) as string[]) : [];
  if (!list.includes(email)) {
    list.push(email);
    localStorage.setItem(STORAGE_KEYS.newsletter, JSON.stringify(list));
  }
}

export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveNewsletterEmail(email.trim().toLowerCase());
    setSubscribed(true);
    setEmail("");
  }

  return (
    <section className="mx-auto max-w-xl space-y-6">
      <header className="text-center">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Newsletter</p>
        <h1 className="text-3xl font-bold tracking-tight">Stay in the Loop</h1>
        <p className="text-sm text-muted-foreground">
          Get early access to sales, new arrivals, and member-only events.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Subscribe</CardTitle>
        </CardHeader>
        <CardContent>
          {subscribed ? (
            <div className="space-y-3 text-center">
              <p className="font-semibold">You are subscribed!</p>
              <p className="text-sm text-muted-foreground">
                Watch your inbox for a welcome email with 10% off your next order.
              </p>
              <Button type="button" variant="outline" onClick={() => setSubscribed(false)}>
                Subscribe another email
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="newsletter-email">Email address</Label>
                <Input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Subscribe
              </Button>
              <p className="text-xs text-muted-foreground">
                By subscribing you agree to receive marketing emails. Unsubscribe anytime from any email.
              </p>
            </form>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
