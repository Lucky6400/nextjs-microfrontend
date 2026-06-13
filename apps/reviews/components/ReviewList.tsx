import { Badge, Card, CardContent } from "@repo/ui";
import type { Review } from "@repo/types";
import RatingStars from "@/components/RatingStars";

type ReviewListProps = {
  reviews: Review[];
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function ReviewList({ reviews }: ReviewListProps) {
  if (reviews.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-sm text-muted-foreground">
          No reviews yet. Be the first to share your experience.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <Card key={review.id}>
          <CardContent className="space-y-3 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-medium text-foreground">{review.author}</p>
                <p className="text-xs text-muted-foreground">{formatDate(review.createdAt)}</p>
              </div>
              <div className="flex items-center gap-2">
                <RatingStars rating={review.rating} size="sm" />
                {review.verified ? (
                  <Badge className="border-emerald-200 bg-emerald-50 text-emerald-800">Verified</Badge>
                ) : null}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">{review.title}</h4>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{review.body}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
