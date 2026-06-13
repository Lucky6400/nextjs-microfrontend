import { useCallback, useEffect, useState } from "react";
import { subscribeStorageChange } from "@repo/event-bus";
import { getProductReviews } from "@repo/storage";
import type { Review } from "@repo/types";
import { getSeedReviewsForProduct } from "@/data/seed-reviews";
import { mergeReviews } from "@/lib/reviewStats";

export function useProductReviews(productId: string) {
  const [reviews, setReviews] = useState<Review[]>([]);

  const refresh = useCallback(() => {
    const stored = getProductReviews(productId);
    const seed = getSeedReviewsForProduct(productId);
    setReviews(mergeReviews(seed, stored));
  }, [productId]);

  useEffect(() => {
    refresh();
    return subscribeStorageChange((key) => {
      if (key.includes("reviews")) {
        refresh();
      }
    });
  }, [refresh]);

  return { reviews, refresh };
}
