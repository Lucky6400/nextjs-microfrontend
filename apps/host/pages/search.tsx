import Head from "next/head";
import { useRouter } from "next/router";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const SearchPage = createRemoteComponent(() => import("shop/SearchPage"));

export default function SearchRoute() {
  const router = useRouter();
  const query =
    typeof router.query.q === "string"
      ? router.query.q
      : typeof router.query.query === "string"
        ? router.query.query
        : "";

  return (
    <>
      <Head>
        <title>{query ? `Search: ${query}` : "Search"} | Meridian</title>
      </Head>
      <FederatedPage
        component={SearchPage}
        props={{ query }}
        label="shop/SearchPage"
      />
    </>
  );
}
