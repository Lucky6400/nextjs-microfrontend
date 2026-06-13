import { useEffect, useState, type ChangeEvent } from "react";
import { getPromoCode, setPromoCode } from "@repo/storage";
import type { PromoCode } from "@repo/types";
import { Button, Input } from "@repo/ui";
import { findPromo } from "@/data/promos";

type PromoCodeInputProps = {
  subtotal?: number;
  onApplied?: (promo: PromoCode | null) => void;
  className?: string;
};

type PromoMessage = {
  type: "success" | "error";
  text: string;
};

export default function PromoCodeInput({ subtotal = 0, onApplied, className }: PromoCodeInputProps) {
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<PromoCode | null>(null);
  const [message, setMessage] = useState<PromoMessage | null>(null);

  useEffect(() => {
    const stored = getPromoCode();
    if (stored) {
      const promo = findPromo(stored);
      if (promo && (promo.minOrder === undefined || subtotal >= promo.minOrder)) {
        setApplied(promo);
        setCode(promo.code);
      }
    }
  }, [subtotal]);

  const handleApply = () => {
    const promo = findPromo(code);

    if (!promo) {
      setMessage({ type: "error", text: "Invalid promo code. Try SAVE10, WELCOME15, or FREESHIP." });
      setApplied(null);
      setPromoCode(null);
      onApplied?.(null);
      return;
    }

    if (promo.minOrder !== undefined && subtotal < promo.minOrder) {
      setMessage({
        type: "error",
        text: `${promo.code} requires a minimum order of $${promo.minOrder.toFixed(2)}.`,
      });
      setApplied(null);
      setPromoCode(null);
      onApplied?.(null);
      return;
    }

    setPromoCode(promo.code);
    setApplied(promo);
    setMessage({ type: "success", text: `Promo ${promo.code} applied.` });
    onApplied?.(promo);
  };

  const handleClear = () => {
    setCode("");
    setApplied(null);
    setMessage(null);
    setPromoCode(null);
    onApplied?.(null);
  };

  return (
    <div className={className}>
      <div className="flex gap-2">
        <Input
          value={code}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            setCode(event.target.value.toUpperCase())
          }
          placeholder="Enter promo code"
          aria-label="Promo code"
        />
        {applied ? (
          <Button type="button" variant="outline" onClick={handleClear}>
            Remove
          </Button>
        ) : (
          <Button type="button" onClick={handleApply} disabled={!code.trim()}>
            Apply
          </Button>
        )}
      </div>
      {message ? (
        <p
          className={`mt-2 text-sm ${message.type === "success" ? "text-emerald-700" : "text-destructive"}`}
          role="status"
        >
          {message.text}
        </p>
      ) : null}
      <p className="mt-2 text-xs text-muted-foreground">
        Available: SAVE10 (10% off), WELCOME15 (15% off $50+), FREESHIP (free shipping)
      </p>
    </div>
  );
}
