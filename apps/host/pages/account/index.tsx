import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const AccountDashboard = createRemoteComponent(() => import("account/AccountDashboard"));

export default function AccountRoute() {
  return (
    <>
      <Head>
        <title>My Account | Meridian</title>
      </Head>
      <FederatedPage component={AccountDashboard} label="account/AccountDashboard" />
    </>
  );
}
