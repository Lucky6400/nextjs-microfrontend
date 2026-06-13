import Head from "next/head";
import { useState } from "react";
import OrdersPage from "@/components/OrdersPage";
import OrderDetailPage from "@/components/OrderDetailPage";
import OrderTrackingPage from "@/components/OrderTrackingPage";
import ReturnsPage from "@/components/ReturnsPage";
import ReturnDetailPage from "@/components/ReturnDetailPage";
import NewReturnPage from "@/components/NewReturnPage";
import { Button } from "@repo/ui";

const views = [
  { id: "orders", label: "Orders" },
  { id: "detail", label: "Order Detail" },
  { id: "tracking", label: "Tracking" },
  { id: "returns", label: "Returns" },
  { id: "return-detail", label: "Return Detail" },
  { id: "new-return", label: "New Return" },
] as const;

type ViewId = (typeof views)[number]["id"];

export default function OrdersPreviewPage() {
  const [view, setView] = useState<ViewId>("orders");

  return (
    <>
      <Head>
        <title>Orders Remote</title>
      </Head>
      <main className="min-h-screen px-6 py-10">
        <nav className="mb-8 flex flex-wrap gap-2">
          {views.map((v) => (
            <Button
              key={v.id}
              type="button"
              variant={view === v.id ? "default" : "outline"}
              size="sm"
              onClick={() => setView(v.id)}
            >
              {v.label}
            </Button>
          ))}
        </nav>
        {view === "orders" ? <OrdersPage /> : null}
        {view === "detail" ? <OrderDetailPage orderId="ord_demo" /> : null}
        {view === "tracking" ? <OrderTrackingPage /> : null}
        {view === "returns" ? <ReturnsPage /> : null}
        {view === "return-detail" ? <ReturnDetailPage returnId="ret_demo" /> : null}
        {view === "new-return" ? <NewReturnPage /> : null}
      </main>
    </>
  );
}
