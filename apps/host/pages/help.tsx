import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const HelpCenterPage = createRemoteComponent(() => import("content/HelpCenterPage"));

export default function HelpRoute() {
  return (
    <>
      <Head>
        <title>Help Center | Meridian</title>
      </Head>
      <FederatedPage component={HelpCenterPage} label="content/HelpCenterPage" />
    </>
  );
}
