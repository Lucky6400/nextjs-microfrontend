import { useEffect, useState } from "react";
import { subscribeStorageChange } from "@repo/event-bus";
import { getRecentlyViewed } from "@repo/storage";
import { STORAGE_KEYS } from "@repo/types";
import FederatedPage from "@/components/FederatedPage";
import { createRemoteComponent } from "@/lib/createRemoteComponent";

const ProductDetailPage = createRemoteComponent(() => import("shop/ProductDetailPage"));
const ProductReviewsSection = createRemoteComponent(
  () => import("reviews/ProductReviewsSection")
);

type ProductDetailWithReviewsProps = {
  slug: string;
};

export default function ProductDetailWithReviews({ slug }: ProductDetailWithReviewsProps) {
  const [productId, setProductId] = useState<string | null>(null);

  useEffect(() => {
    setProductId(null);
  }, [slug]);

  useEffect(() => {
    const sync = () => {
      const [latest] = getRecentlyViewed();
      if (latest) {
        setProductId(latest);
      }
    };

    sync();
    return subscribeStorageChange((key) => {
      if (key === STORAGE_KEYS.recentlyViewed) {
        sync();
      }
    });
  }, [slug]);

  return (
    <div className="space-y-10">
      <FederatedPage
        component={ProductDetailPage}
        props={{ slug }}
        label="shop/ProductDetailPage"
      />
      {productId ? (
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FederatedPage
            component={ProductReviewsSection}
            props={{ productId }}
            label="reviews/ProductReviewsSection"
          />
        </div>
      ) : null}
    </div>
  );
}
