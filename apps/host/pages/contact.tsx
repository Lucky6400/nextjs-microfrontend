import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const ContactPage = createRemoteComponent(() => import("content/ContactPage"));

export default function ContactRoute() {
  return (
    <>
      <Head>
        <title>Contact | Meridian</title>
      </Head>
      <FederatedPage component={ContactPage} label="content/ContactPage" />
    </>
  );
}
