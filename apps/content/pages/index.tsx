import Head from "next/head";
import { useState } from "react";
import { Button } from "@repo/ui";
import AboutPage from "@/components/AboutPage";
import ContactPage from "@/components/ContactPage";
import FaqPage from "@/components/FaqPage";
import HelpCenterPage from "@/components/HelpCenterPage";
import ShippingPolicyPage from "@/components/ShippingPolicyPage";
import ReturnsPolicyPage from "@/components/ReturnsPolicyPage";
import PrivacyPolicyPage from "@/components/PrivacyPolicyPage";
import TermsPage from "@/components/TermsPage";
import StoreLocatorPage from "@/components/StoreLocatorPage";
import StoreDetailPage from "@/components/StoreDetailPage";
import NewsletterPage from "@/components/NewsletterPage";
import SupportChatWidget from "@/components/SupportChatWidget";

const views = [
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
  { id: "faq", label: "FAQ" },
  { id: "help", label: "Help Center" },
  { id: "shipping", label: "Shipping" },
  { id: "returns-policy", label: "Returns Policy" },
  { id: "privacy", label: "Privacy" },
  { id: "terms", label: "Terms" },
  { id: "stores", label: "Stores" },
  { id: "store-detail", label: "Store Detail" },
  { id: "newsletter", label: "Newsletter" },
] as const;

type ViewId = (typeof views)[number]["id"];

export default function ContentPreviewPage() {
  const [view, setView] = useState<ViewId>("about");

  return (
    <>
      <Head>
        <title>Content Remote</title>
      </Head>
      <main className="min-h-screen px-6 py-10 pb-24">
        <nav className="mb-8 flex flex-wrap gap-2">
          {views.map((v) => (
            <Button
              key={v.id}
              type="button"
              variant={view === v.id ? "default" : "outline"}
              size="sm"
              onClick={() => setView(v.id)}
            >
              {v.label}
            </Button>
          ))}
        </nav>
        {view === "about" ? <AboutPage /> : null}
        {view === "contact" ? <ContactPage /> : null}
        {view === "faq" ? <FaqPage /> : null}
        {view === "help" ? <HelpCenterPage /> : null}
        {view === "shipping" ? <ShippingPolicyPage /> : null}
        {view === "returns-policy" ? <ReturnsPolicyPage /> : null}
        {view === "privacy" ? <PrivacyPolicyPage /> : null}
        {view === "terms" ? <TermsPage /> : null}
        {view === "stores" ? <StoreLocatorPage /> : null}
        {view === "store-detail" ? <StoreDetailPage storeSlug="seattle-downtown" /> : null}
        {view === "newsletter" ? <NewsletterPage /> : null}
      </main>
      <SupportChatWidget />
    </>
  );
}
