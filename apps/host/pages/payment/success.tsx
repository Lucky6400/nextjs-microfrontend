import Head from "next/head";
import { useRouter } from "next/router";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const PaymentSuccessPage = createRemoteComponent(
  () => import("checkout/PaymentSuccessPage")
);

export default function PaymentSuccessRoute() {
  const router = useRouter();
  const orderId =
    typeof router.query.orderId === "string" ? router.query.orderId : undefined;

  return (
    <>
      <Head>
        <title>Payment Successful | Meridian</title>
      </Head>
      <FederatedPage
        component={PaymentSuccessPage}
        props={{ orderId }}
        label="checkout/PaymentSuccessPage"
      />
    </>
  );
}
