import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const DealsPage = createRemoteComponent(() => import("shop/DealsPage"));

export default function DealsRoute() {
  return (
    <>
      <Head>
        <title>Deals | Meridian</title>
      </Head>
      <FederatedPage component={DealsPage} label="shop/DealsPage" />
    </>
  );
}
