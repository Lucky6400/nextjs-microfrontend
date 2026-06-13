import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const ReturnsPolicyPage = createRemoteComponent(
  () => import("content/ReturnsPolicyPage")
);

export default function ReturnsPolicyRoute() {
  return (
    <>
      <Head>
        <title>Returns Policy | Meridian</title>
      </Head>
      <FederatedPage
        component={ReturnsPolicyPage}
        label="content/ReturnsPolicyPage"
      />
    </>
  );
}
