import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const AboutPage = createRemoteComponent(() => import("content/AboutPage"));

export default function AboutRoute() {
  return (
    <>
      <Head>
        <title>About | Meridian</title>
      </Head>
      <FederatedPage component={AboutPage} label="content/AboutPage" />
    </>
  );
}
