import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const OrdersPage = createRemoteComponent(() => import("orders/OrdersPage"));

export default function OrdersRoute() {
  return (
    <>
      <Head>
        <title>Orders | Meridian</title>
      </Head>
      <FederatedPage component={OrdersPage} label="orders/OrdersPage" />
    </>
  );
}
