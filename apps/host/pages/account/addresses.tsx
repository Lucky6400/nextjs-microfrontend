import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const AddressesPage = createRemoteComponent(() => import("account/AddressesPage"));

export default function AddressesRoute() {
  return (
    <>
      <Head>
        <title>Addresses | Meridian</title>
      </Head>
      <FederatedPage component={AddressesPage} label="account/AddressesPage" />
    </>
  );
}
