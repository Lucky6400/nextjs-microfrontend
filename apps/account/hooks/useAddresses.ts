import { useCallback, useEffect, useState } from "react";
import { subscribeStorageChange } from "@repo/event-bus";
import { getAddresses, setAddresses } from "@repo/storage";
import type { Address } from "@repo/types";
import { STORAGE_KEYS } from "@repo/types";

export function useAddresses() {
  const [addresses, setLocalAddresses] = useState<Address[]>([]);

  const refresh = useCallback(() => {
    setLocalAddresses(getAddresses());
  }, []);

  useEffect(() => {
    refresh();
    return subscribeStorageChange((key) => {
      if (key === STORAGE_KEYS.addresses) {
        refresh();
      }
    });
  }, [refresh]);

  const saveAll = useCallback((next: Address[]) => {
    setAddresses(next);
  }, []);

  return { addresses, saveAll, refresh };
}
