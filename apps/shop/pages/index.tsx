import Head from "next/head";
import HomePage from "@/components/pages/HomePage";

export default function ShopPreviewPage() {
  return (
    <>
      <Head>
        <title>Shop Remote</title>
      </Head>
      <main className="min-h-screen px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <HomePage />
        </div>
      </main>
    </>
  );
}
