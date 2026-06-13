import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const OrderTrackingPage = createRemoteComponent(() => import("orders/OrderTrackingPage"));

export default function OrderTrackRoute() {
  return (
    <>
      <Head>
        <title>Track Order | Meridian</title>
      </Head>
      <FederatedPage component={OrderTrackingPage} label="orders/OrderTrackingPage" />
    </>
  );
}
