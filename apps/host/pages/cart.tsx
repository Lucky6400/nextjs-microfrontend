import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const CartPage = createRemoteComponent(() => import("cart/CartPage"));

export default function CartRoute() {
  return (
    <>
      <Head>
        <title>Cart | Meridian</title>
      </Head>
      <FederatedPage component={CartPage} label="cart/CartPage" />
    </>
  );
}
