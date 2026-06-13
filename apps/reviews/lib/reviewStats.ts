import type { Review } from "@repo/types";

export type ReviewStats = {
  average: number;
  total: number;
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
};

export function computeReviewStats(reviews: Review[]): ReviewStats {
  const distribution: ReviewStats["distribution"] = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

  if (reviews.length === 0) {
    return { average: 0, total: 0, distribution };
  }

  let sum = 0;
  for (const review of reviews) {
    const bucket = Math.min(5, Math.max(1, Math.round(review.rating))) as 1 | 2 | 3 | 4 | 5;
    distribution[bucket] += 1;
    sum += review.rating;
  }

  return {
    average: sum / reviews.length,
    total: reviews.length,
    distribution,
  };
}

export function mergeReviews(seed: Review[], stored: Review[]): Review[] {
  const byId = new Map<string, Review>();
  for (const review of seed) {
    byId.set(review.id, review);
  }
  for (const review of stored) {
    byId.set(review.id, review);
  }
  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}
