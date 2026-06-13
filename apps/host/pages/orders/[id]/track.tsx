import Head from "next/head";
import { useRouter } from "next/router";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const OrderTrackingPage = createRemoteComponent(() => import("orders/OrderTrackingPage"));

export default function OrderIdTrackRoute() {
  const router = useRouter();
  const orderId = typeof router.query.id === "string" ? router.query.id : undefined;

  return (
    <>
      <Head>
        <title>Track Order | Meridian</title>
      </Head>
      <FederatedPage
        component={OrderTrackingPage}
        props={{ orderId }}
        label="orders/OrderTrackingPage"
      />
    </>
  );
}
