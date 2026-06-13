import { useEffect, useState } from "react";
import { hasCookieConsent, setCookieConsent } from "@repo/storage";
import Link from "next/link";
import { Button, buttonVariants, cn } from "@repo/ui";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(!hasCookieConsent());
  }, []);

  if (!visible) {
    return null;
  }

  function accept(): void {
    setCookieConsent();
    setVisible(false);
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 p-4 shadow-lg backdrop-blur sm:p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          We use cookies to keep your cart, wishlist, and preferences in sync across
          microfrontends. By continuing, you agree to local storage on this device.
        </p>
        <div className="flex shrink-0 gap-2">
          <Link href="/privacy" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
            Learn more
          </Link>
          <Button size="sm" onClick={accept}>
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
