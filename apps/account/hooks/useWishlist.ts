import { useCallback, useEffect, useState } from "react";
import { subscribeWishlistUpdated } from "@repo/event-bus";
import { getWishlist } from "@repo/storage";
import type { WishlistItem } from "@repo/types";

export function useWishlist() {
  const [items, setItems] = useState<WishlistItem[]>([]);

  const refresh = useCallback(() => {
    setItems(getWishlist());
  }, []);

  useEffect(() => {
    refresh();
    return subscribeWishlistUpdated(refresh);
  }, [refresh]);

  return { items, refresh };
}
