import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const ReturnsPage = createRemoteComponent(() => import("orders/ReturnsPage"));

export default function ReturnsRoute() {
  return (
    <>
      <Head>
        <title>Returns | Meridian</title>
      </Head>
      <FederatedPage component={ReturnsPage} label="orders/ReturnsPage" />
    </>
  );
}
