import Head from "next/head";
import GuestCheckoutGate from "@/components/GuestCheckoutGate";

export default function CheckoutPreviewPage() {
  return (
    <>
      <Head>
        <title>Checkout Remote</title>
      </Head>
      <main className="min-h-screen px-6 py-10">
        <GuestCheckoutGate />
      </main>
    </>
  );
}
