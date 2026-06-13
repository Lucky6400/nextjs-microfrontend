import type { StorageKey } from "@repo/types";

export const EVENTS = {
  storage: "ecommerce:storage",
  cartUpdated: "ecommerce:cart-updated",
  wishlistUpdated: "ecommerce:wishlist-updated",
  orderCreated: "ecommerce:order-created",
  authChanged: "ecommerce:auth-changed",
} as const;

export type StorageEventDetail = {
  key: StorageKey;
};

export function emitStorageChange(key: StorageKey): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<StorageEventDetail>(EVENTS.storage, { detail: { key } })
  );
  if (key.includes("cart")) {
    window.dispatchEvent(new CustomEvent(EVENTS.cartUpdated));
  }
  if (key.includes("wishlist")) {
    window.dispatchEvent(new CustomEvent(EVENTS.wishlistUpdated));
  }
}

export function subscribeStorageChange(
  callback: (key: StorageKey) => void
): () => void {
  if (typeof window === "undefined") return () => undefined;

  const handler = (event: Event) => {
    const custom = event as CustomEvent<StorageEventDetail>;
    if (custom.detail?.key) {
      callback(custom.detail.key);
    }
  };

  const storageHandler = (event: StorageEvent) => {
    if (event.key) {
      callback(event.key as StorageKey);
    }
  };

  window.addEventListener(EVENTS.storage, handler);
  window.addEventListener("storage", storageHandler);

  return () => {
    window.removeEventListener(EVENTS.storage, handler);
    window.removeEventListener("storage", storageHandler);
  };
}

export function subscribeCartUpdated(callback: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  window.addEventListener(EVENTS.cartUpdated, callback);
  return () => window.removeEventListener(EVENTS.cartUpdated, callback);
}

export function subscribeWishlistUpdated(callback: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  window.addEventListener(EVENTS.wishlistUpdated, callback);
  return () => window.removeEventListener(EVENTS.wishlistUpdated, callback);
}
