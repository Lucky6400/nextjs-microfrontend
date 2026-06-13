import Head from "next/head";
import { useRouter } from "next/router";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const LoginPage = createRemoteComponent(() => import("account/LoginPage"));

export default function LoginRoute() {
  const router = useRouter();

  return (
    <>
      <Head>
        <title>Sign In | Meridian</title>
      </Head>
      <FederatedPage
        component={LoginPage}
        props={{ onSuccess: () => void router.push("/account") }}
        label="account/LoginPage"
      />
    </>
  );
}
