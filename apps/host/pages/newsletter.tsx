import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const NewsletterPage = createRemoteComponent(() => import("content/NewsletterPage"));

export default function NewsletterRoute() {
  return (
    <>
      <Head>
        <title>Newsletter | Meridian</title>
      </Head>
      <FederatedPage component={NewsletterPage} label="content/NewsletterPage" />
    </>
  );
}
