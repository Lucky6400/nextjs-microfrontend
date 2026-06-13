import Head from "next/head";
import ProductReviewsSection from "@/components/ProductReviewsSection";
import RatingStars from "@/components/RatingStars";

const PREVIEW_PRODUCT_ID = "prod-001";

export default function ReviewsPreviewPage() {
  return (
    <>
      <Head>
        <title>Reviews Remote</title>
      </Head>
      <main className="min-h-screen px-6 py-10">
        <div className="mx-auto max-w-5xl space-y-8">
          <header className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              Reviews Microfrontend
            </p>
            <h1 className="text-3xl font-bold tracking-tight">Reviews Remote Preview</h1>
            <p className="text-sm text-muted-foreground">
              Served from the <strong>reviews</strong> remote on port 3004.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              Sample rating:
              <RatingStars rating={4.6} showValue />
            </div>
          </header>

          <ProductReviewsSection productId={PREVIEW_PRODUCT_ID} />
        </div>
      </main>
    </>
  );
}
