import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const HomePage = createRemoteComponent(() => import("shop/HomePage"));

export default function IndexPage() {
  return (
    <>
      <Head>
        <title>Meridian — Shop</title>
      </Head>
      <FederatedPage component={HomePage} label="shop/HomePage" />
    </>
  );
}
