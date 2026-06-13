import Head from "next/head";
import { useRouter } from "next/router";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const RegisterPage = createRemoteComponent(() => import("account/RegisterPage"));

export default function RegisterRoute() {
  const router = useRouter();

  return (
    <>
      <Head>
        <title>Create Account | Meridian</title>
      </Head>
      <FederatedPage
        component={RegisterPage}
        props={{ onSuccess: () => void router.push("/account") }}
        label="account/RegisterPage"
      />
    </>
  );
}
