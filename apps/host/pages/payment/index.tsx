import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const PaymentPage = createRemoteComponent(() => import("checkout/PaymentPage"));

export default function PaymentRoute() {
  return (
    <>
      <Head>
        <title>Payment | Meridian</title>
      </Head>
      <FederatedPage component={PaymentPage} label="checkout/PaymentPage" />
    </>
  );
}
