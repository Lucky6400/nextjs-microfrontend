import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const PrivacyPolicyPage = createRemoteComponent(
  () => import("content/PrivacyPolicyPage")
);

export default function PrivacyRoute() {
  return (
    <>
      <Head>
        <title>Privacy Policy | Meridian</title>
      </Head>
      <FederatedPage
        component={PrivacyPolicyPage}
        label="content/PrivacyPolicyPage"
      />
    </>
  );
}
