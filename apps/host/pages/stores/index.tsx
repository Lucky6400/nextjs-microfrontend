import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const StoreLocatorPage = createRemoteComponent(() => import("content/StoreLocatorPage"));

export default function StoresRoute() {
  return (
    <>
      <Head>
        <title>Store Locator | Meridian</title>
      </Head>
      <FederatedPage component={StoreLocatorPage} label="content/StoreLocatorPage" />
    </>
  );
}
