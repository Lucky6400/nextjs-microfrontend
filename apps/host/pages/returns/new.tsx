import Head from "next/head";
import { useRouter } from "next/router";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const NewReturnPage = createRemoteComponent(() => import("orders/NewReturnPage"));

export default function NewReturnRoute() {
  const router = useRouter();
  const orderId =
    typeof router.query.orderId === "string" ? router.query.orderId : undefined;

  return (
    <>
      <Head>
        <title>Start a Return | Meridian</title>
      </Head>
      <FederatedPage
        component={NewReturnPage}
        props={{ orderId }}
        label="orders/NewReturnPage"
      />
    </>
  );
}
