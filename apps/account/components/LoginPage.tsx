import { FormEvent, useState } from "react";
import { generateId, setAuth } from "@repo/storage";
import type { AuthSession } from "@repo/types";
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label } from "@repo/ui";

type LoginPageProps = {
  onSuccess?: () => void;
};

export default function LoginPage({ onSuccess }: LoginPageProps) {
  const [email, setEmail] = useState("demo@meridian.shop");
  const [password, setPassword] = useState("password");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError("Email and password are required.");
      return;
    }

    const session: AuthSession = {
      user: {
        id: generateId("user"),
        email: email.trim(),
        name: email.split("@")[0] ?? "Customer",
        loyaltyPoints: 2450,
      },
      token: generateId("token"),
      createdAt: new Date().toISOString(),
    };

    setAuth(session);
    onSuccess?.();
  }

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
        <p className="text-sm text-muted-foreground">
          Mock authentication stored in localStorage via @repo/storage.
        </p>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="login-email">Email</Label>
            <Input
              id="login-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="login-password">Password</Label>
            <Input
              id="login-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <Button type="submit" className="w-full">
            Sign In
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
