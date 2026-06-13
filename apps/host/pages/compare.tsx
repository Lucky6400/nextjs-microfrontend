import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const ComparePage = createRemoteComponent(() => import("shop/ComparePage"));

export default function CompareRoute() {
  return (
    <>
      <Head>
        <title>Compare | Meridian</title>
      </Head>
      <FederatedPage component={ComparePage} label="shop/ComparePage" />
    </>
  );
}
