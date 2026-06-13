import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const TermsPage = createRemoteComponent(() => import("content/TermsPage"));

export default function TermsRoute() {
  return (
    <>
      <Head>
        <title>Terms of Service | Meridian</title>
      </Head>
      <FederatedPage component={TermsPage} label="content/TermsPage" />
    </>
  );
}
