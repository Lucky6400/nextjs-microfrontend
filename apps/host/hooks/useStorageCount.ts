import { useEffect, useState } from "react";
import { subscribeStorageChange } from "@repo/event-bus";
import { getCartCount, getWishlist } from "@repo/storage";
import { STORAGE_KEYS } from "@repo/types";

export type StorageCountKind = "cart" | "wishlist";

function readCount(kind: StorageCountKind): number {
  if (kind === "cart") {
    return getCartCount();
  }
  return getWishlist().length;
}

function isRelevantKey(kind: StorageCountKind, key: string): boolean {
  if (kind === "cart") {
    return key === STORAGE_KEYS.cart;
  }
  return key === STORAGE_KEYS.wishlist;
}

export function useStorageCount(kind: StorageCountKind): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const refresh = () => setCount(readCount(kind));
    refresh();
    return subscribeStorageChange((key) => {
      if (isRelevantKey(kind, key)) {
        refresh();
      }
    });
  }, [kind]);

  return count;
}
