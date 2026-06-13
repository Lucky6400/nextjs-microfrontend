import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const CategoriesPage = createRemoteComponent(() => import("shop/CategoriesPage"));

export default function CategoriesRoute() {
  return (
    <>
      <Head>
        <title>Categories | Meridian</title>
      </Head>
      <FederatedPage component={CategoriesPage} label="shop/CategoriesPage" />
    </>
  );
}
