import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const ReviewPage = createRemoteComponent(() => import("checkout/ReviewPage"));

export default function CheckoutReviewRoute() {
  return (
    <>
      <Head>
        <title>Review Order | Meridian</title>
      </Head>
      <FederatedPage component={ReviewPage} label="checkout/ReviewPage" />
    </>
  );
}
