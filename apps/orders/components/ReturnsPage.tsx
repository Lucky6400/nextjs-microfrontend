import { useEffect, useState } from "react";
import { getReturns } from "@repo/storage";
import { subscribeStorageChange } from "@repo/event-bus";
import type { ReturnRequest } from "@repo/types";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import { formatReturnStatus } from "@/lib/returns";
import { formatDate } from "@/lib/format";

const statusVariant: Record<ReturnRequest["status"], string> = {
  requested: "bg-amber-50 text-amber-800 border-amber-200",
  approved: "bg-blue-50 text-blue-800 border-blue-200",
  shipped: "bg-violet-50 text-violet-800 border-violet-200",
  received: "bg-emerald-50 text-emerald-800 border-emerald-200",
  refunded: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

export default function ReturnsPage() {
  const [returns, setReturns] = useState<ReturnRequest[]>([]);

  useEffect(() => {
    setReturns(getReturns());
    return subscribeStorageChange((key) => {
      if (key.includes("returns")) setReturns(getReturns());
    });
  }, []);

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Returns</p>
        <h1 className="text-3xl font-bold tracking-tight">Your Returns</h1>
        <p className="text-sm text-muted-foreground">
          View and track return requests submitted from your orders.
        </p>
      </header>

      {returns.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            No return requests yet. Start a return from an eligible order.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {returns.map((ret) => (
            <Card key={ret.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
                <div>
                  <CardTitle className="text-base font-semibold">Return {ret.id}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Order {ret.orderId} · {formatDate(ret.createdAt)}
                  </p>
                </div>
                <Badge className={statusVariant[ret.status]}>{formatReturnStatus(ret.status)}</Badge>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p>
                  <span className="text-muted-foreground">Type:</span>{" "}
                  {ret.type === "refund" ? "Refund" : "Exchange"}
                </p>
                <p>
                  <span className="text-muted-foreground">Reason:</span> {ret.reason}
                </p>
                <p className="text-muted-foreground">
                  {ret.items.length} item{ret.items.length !== 1 ? "s" : ""}:{" "}
                  {ret.items.map((i) => i.name).join(", ")}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
