import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const ProductsPage = createRemoteComponent(() => import("shop/ProductsPage"));

export default function ProductsRoute() {
  return (
    <>
      <Head>
        <title>Products | Meridian</title>
      </Head>
      <FederatedPage component={ProductsPage} label="shop/ProductsPage" />
    </>
  );
}
