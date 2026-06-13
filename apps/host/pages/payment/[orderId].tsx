import Head from "next/head";
import { useRouter } from "next/router";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const OrderReceiptPage = createRemoteComponent(() => import("checkout/OrderReceiptPage"));

export default function OrderReceiptRoute() {
  const router = useRouter();
  const orderId = typeof router.query.orderId === "string" ? router.query.orderId : "";

  if (!orderId) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Order Receipt | Meridian</title>
      </Head>
      <FederatedPage
        component={OrderReceiptPage}
        props={{ orderId }}
        label="checkout/OrderReceiptPage"
      />
    </>
  );
}
