import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import type { Review } from "@repo/types";
import RatingStars from "@/components/RatingStars";
import { computeReviewStats } from "@/lib/reviewStats";

type ReviewSummaryProps = {
  reviews: Review[];
};

export default function ReviewSummary({ reviews }: ReviewSummaryProps) {
  const stats = computeReviewStats(reviews);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Customer Reviews</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <p className="text-4xl font-bold tracking-tight">{stats.average.toFixed(1)}</p>
            <RatingStars rating={stats.average} showValue />
          </div>
          <p className="text-sm text-muted-foreground">Based on {stats.total} reviews</p>
        </div>

        <div className="space-y-2">
          {([5, 4, 3, 2, 1] as const).map((stars) => {
            const count = stats.distribution[stars];
            const percent = stats.total > 0 ? (count / stats.total) * 100 : 0;
            return (
              <div key={stars} className="flex items-center gap-3 text-sm">
                <span className="w-8 text-muted-foreground">{stars}★</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-amber-400 transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="w-8 text-right text-muted-foreground">{count}</span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
