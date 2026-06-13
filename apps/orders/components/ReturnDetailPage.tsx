import { useEffect, useState } from "react";
import { getReturnById } from "@repo/storage";
import { subscribeStorageChange } from "@repo/event-bus";
import type { ReturnRequest } from "@repo/types";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import { formatReturnStatus } from "@/lib/returns";
import { formatDate } from "@/lib/format";

type ReturnDetailPageProps = {
  returnId: string;
};

const statusVariant: Record<ReturnRequest["status"], string> = {
  requested: "bg-amber-50 text-amber-800 border-amber-200",
  approved: "bg-blue-50 text-blue-800 border-blue-200",
  shipped: "bg-violet-50 text-violet-800 border-violet-200",
  received: "bg-emerald-50 text-emerald-800 border-emerald-200",
  refunded: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

export default function ReturnDetailPage({ returnId }: ReturnDetailPageProps) {
  const [ret, setRet] = useState<ReturnRequest | undefined>();

  useEffect(() => {
    const load = () => setRet(getReturnById(returnId));
    load();
    return subscribeStorageChange((key) => {
      if (key.includes("returns")) load();
    });
  }, [returnId]);

  if (!ret) {
    return (
      <section className="mx-auto max-w-3xl">
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            Return <strong>{returnId}</strong> was not found.
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Return Detail</p>
          <h1 className="text-2xl font-bold tracking-tight">{ret.id}</h1>
          <p className="text-sm text-muted-foreground">
            Order {ret.orderId} · Submitted {formatDate(ret.createdAt)}
          </p>
        </div>
        <Badge className={statusVariant[ret.status]}>{formatReturnStatus(ret.status)}</Badge>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Return Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            <span className="text-muted-foreground">Type:</span>{" "}
            {ret.type === "refund" ? "Refund" : "Exchange"}
          </p>
          <p>
            <span className="text-muted-foreground">Reason:</span> {ret.reason}
          </p>
          <div>
            <p className="mb-2 text-muted-foreground">Items</p>
            <ul className="space-y-2">
              {ret.items.map((item) => (
                <li key={item.productId} className="rounded-md border px-3 py-2">
                  {item.name} · Qty {item.quantity}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Return Timeline</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {ret.timeline.map((event) => (
            <div key={event.status} className="flex gap-3">
              <div
                className={`mt-1 h-3 w-3 shrink-0 rounded-full ${
                  event.completed ? "bg-primary" : "bg-muted"
                }`}
              />
              <div>
                <p className={`text-sm font-medium ${event.completed ? "" : "text-muted-foreground"}`}>
                  {event.label}
                </p>
                {event.completed && event.timestamp ? (
                  <p className="text-xs text-muted-foreground">{formatDate(event.timestamp)}</p>
                ) : null}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
