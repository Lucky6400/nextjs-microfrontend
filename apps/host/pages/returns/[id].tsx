import Head from "next/head";
import { useRouter } from "next/router";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const ReturnDetailPage = createRemoteComponent(() => import("orders/ReturnDetailPage"));

export default function ReturnDetailRoute() {
  const router = useRouter();
  const returnId = typeof router.query.id === "string" ? router.query.id : "";

  if (!returnId) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Return Details | Meridian</title>
      </Head>
      <FederatedPage
        component={ReturnDetailPage}
        props={{ returnId }}
        label="orders/ReturnDetailPage"
      />
    </>
  );
}
