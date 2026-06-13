import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const GuestCheckoutGate = createRemoteComponent(() => import("checkout/GuestCheckoutGate"));

export default function CheckoutRoute() {
  return (
    <>
      <Head>
        <title>Checkout | Meridian</title>
      </Head>
      <FederatedPage component={GuestCheckoutGate} label="checkout/GuestCheckoutGate" />
    </>
  );
}
