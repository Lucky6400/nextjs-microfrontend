import { useCallback, useEffect, useState } from "react";
import { subscribeCartUpdated } from "@repo/event-bus";
import {
  getCart,
  getCartCount,
  getCartSubtotal,
  removeFromCart,
  updateCartQuantity,
} from "@repo/storage";
import type { CartItem } from "@repo/types";

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [itemCount, setItemCount] = useState(0);

  const refresh = useCallback(() => {
    setItems(getCart());
    setSubtotal(getCartSubtotal());
    setItemCount(getCartCount());
  }, []);

  useEffect(() => {
    refresh();
    return subscribeCartUpdated(refresh);
  }, [refresh]);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    updateCartQuantity(productId, quantity);
  }, []);

  const removeItem = useCallback((productId: string) => {
    removeFromCart(productId);
  }, []);

  return { items, subtotal, itemCount, setQuantity, removeItem, refresh };
}
