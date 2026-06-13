import Head from "next/head";
import { useRouter } from "next/router";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const StoreDetailPage = createRemoteComponent(() => import("content/StoreDetailPage"));

export default function StoreDetailRoute() {
  const router = useRouter();
  const storeSlug = typeof router.query.slug === "string" ? router.query.slug : "";

  if (!storeSlug) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Store | Meridian</title>
      </Head>
      <FederatedPage
        component={StoreDetailPage}
        props={{ storeSlug }}
        label="content/StoreDetailPage"
      />
    </>
  );
}
