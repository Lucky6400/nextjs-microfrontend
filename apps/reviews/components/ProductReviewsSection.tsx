import ReviewForm from "@/components/ReviewForm";
import ReviewList from "@/components/ReviewList";
import ReviewSummary from "@/components/ReviewSummary";
import { useProductReviews } from "@/hooks/useProductReviews";

type ProductReviewsSectionProps = {
  productId: string;
};

export default function ProductReviewsSection({ productId }: ProductReviewsSectionProps) {
  const { reviews, refresh } = useProductReviews(productId);

  return (
    <section className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Reviews</p>
        <h2 className="text-2xl font-bold tracking-tight">Product Reviews</h2>
        <p className="text-sm text-muted-foreground">Product ID: {productId}</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <ReviewSummary reviews={reviews} />
        <div className="space-y-6">
          <ReviewForm productId={productId} onSubmitted={refresh} />
          <ReviewList reviews={reviews} />
        </div>
      </div>
    </section>
  );
}
