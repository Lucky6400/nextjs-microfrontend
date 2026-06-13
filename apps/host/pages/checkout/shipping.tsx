import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const ShippingPage = createRemoteComponent(() => import("checkout/ShippingPage"));

export default function CheckoutShippingRoute() {
  return (
    <>
      <Head>
        <title>Shipping | Meridian</title>
      </Head>
      <FederatedPage component={ShippingPage} label="checkout/ShippingPage" />
    </>
  );
}
