import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const PaymentMethodsPage = createRemoteComponent(
  () => import("account/PaymentMethodsPage")
);

export default function PaymentMethodsRoute() {
  return (
    <>
      <Head>
        <title>Payment Methods | Meridian</title>
      </Head>
      <FederatedPage
        component={PaymentMethodsPage}
        label="account/PaymentMethodsPage"
      />
    </>
  );
}
