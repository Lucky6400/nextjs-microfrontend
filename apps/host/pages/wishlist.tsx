import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const WishlistPage = createRemoteComponent(() => import("account/WishlistPage"));

export default function WishlistRoute() {
  return (
    <>
      <Head>
        <title>Wishlist | Meridian</title>
      </Head>
      <FederatedPage component={WishlistPage} label="account/WishlistPage" />
    </>
  );
}
