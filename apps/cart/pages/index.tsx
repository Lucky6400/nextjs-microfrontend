import Head from "next/head";
import CartPage from "@/components/CartPage";
import MiniCart from "@/components/MiniCart";

export default function CartPreviewPage() {
  return (
    <>
      <Head>
        <title>Cart Remote</title>
      </Head>
      <main className="min-h-screen px-6 py-10">
        <div className="mb-6 flex justify-end">
          <MiniCart />
        </div>
        <CartPage />
      </main>
    </>
  );
}
