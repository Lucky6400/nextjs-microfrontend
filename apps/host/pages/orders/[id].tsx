import Head from "next/head";
import { useRouter } from "next/router";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const OrderDetailPage = createRemoteComponent(() => import("orders/OrderDetailPage"));

export default function OrderDetailRoute() {
  const router = useRouter();
  const orderId = typeof router.query.id === "string" ? router.query.id : "";

  if (!orderId) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Order Details | Meridian</title>
      </Head>
      <FederatedPage
        component={OrderDetailPage}
        props={{ orderId }}
        label="orders/OrderDetailPage"
      />
    </>
  );
}
