import Head from "next/head";
import { useRouter } from "next/router";
import ProductDetailWithReviews from "@/components/ProductDetailWithReviews";

export default function ProductDetailRoute() {
  const router = useRouter();
  const slug = typeof router.query.slug === "string" ? router.query.slug : "";

  if (!slug) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Product | Meridian</title>
      </Head>
      <ProductDetailWithReviews slug={slug} />
    </>
  );
}
