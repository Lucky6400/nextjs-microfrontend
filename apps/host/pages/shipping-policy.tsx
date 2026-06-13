import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const ShippingPolicyPage = createRemoteComponent(
  () => import("content/ShippingPolicyPage")
);

export default function ShippingPolicyRoute() {
  return (
    <>
      <Head>
        <title>Shipping Policy | Meridian</title>
      </Head>
      <FederatedPage
        component={ShippingPolicyPage}
        label="content/ShippingPolicyPage"
      />
    </>
  );
}
