import { useCallback, useEffect, useState } from "react";
import { subscribeStorageChange } from "@repo/event-bus";
import { getPaymentMethods, setPaymentMethods } from "@repo/storage";
import type { PaymentMethod } from "@repo/types";
import { STORAGE_KEYS } from "@repo/types";

export function usePaymentMethods() {
  const [methods, setLocalMethods] = useState<PaymentMethod[]>([]);

  const refresh = useCallback(() => {
    setLocalMethods(getPaymentMethods());
  }, []);

  useEffect(() => {
    refresh();
    return subscribeStorageChange((key) => {
      if (key === STORAGE_KEYS.paymentMethods) {
        refresh();
      }
    });
  }, [refresh]);

  const saveAll = useCallback((next: PaymentMethod[]) => {
    setPaymentMethods(next);
  }, []);

  return { methods, saveAll, refresh };
}
