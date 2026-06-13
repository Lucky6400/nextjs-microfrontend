import Head from "next/head";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const SettingsPage = createRemoteComponent(() => import("account/SettingsPage"));

export default function SettingsRoute() {
  return (
    <>
      <Head>
        <title>Settings | Meridian</title>
      </Head>
      <FederatedPage component={SettingsPage} label="account/SettingsPage" />
    </>
  );
}
