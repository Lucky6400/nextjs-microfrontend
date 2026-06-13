import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const FaqPage = createRemoteComponent(() => import("content/FaqPage"));

export default function FaqRoute() {
  return (
    <>
      <Head>
        <title>FAQ | Meridian</title>
      </Head>
      <FederatedPage component={FaqPage} label="content/FaqPage" />
    </>
  );
}
