import { FormEvent, useState } from "react";
import { generateId, setAuth } from "@repo/storage";
import type { AuthSession } from "@repo/types";
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label } from "@repo/ui";

type RegisterPageProps = {
  onSuccess?: () => void;
};

export default function RegisterPage({ onSuccess }: RegisterPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || password.length < 6) {
      setError("Enter your name, email, and a password with at least 6 characters.");
      return;
    }

    const session: AuthSession = {
      user: {
        id: generateId("user"),
        email: email.trim(),
        name: name.trim(),
        loyaltyPoints: 500,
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
        <CardTitle>Create Account</CardTitle>
        <p className="text-sm text-muted-foreground">
          Registration creates a mock session in localStorage.
        </p>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="register-name">Full name</Label>
            <Input
              id="register-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-email">Email</Label>
            <Input
              id="register-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-password">Password</Label>
            <Input
              id="register-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={6}
              required
            />
          </div>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <Button type="submit" className="w-full">
            Create Account
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
