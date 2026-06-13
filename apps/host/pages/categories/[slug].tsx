import Head from "next/head";
import { useRouter } from "next/router";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const CategoryProductsPage = createRemoteComponent(
  () => import("shop/CategoryProductsPage")
);

export default function CategoryProductsRoute() {
  const router = useRouter();
  const slug = typeof router.query.slug === "string" ? router.query.slug : "";

  if (!slug) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Category | Meridian</title>
      </Head>
      <FederatedPage
        component={CategoryProductsPage}
        props={{ slug }}
        label="shop/CategoryProductsPage"
      />
    </>
  );
}
