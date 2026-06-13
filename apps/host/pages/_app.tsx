import type { AppProps } from "next/app";
import StoreLayout from "@/components/layout/StoreLayout";
import "@/styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <StoreLayout>
      <Component {...pageProps} />
    </StoreLayout>
  );
}
