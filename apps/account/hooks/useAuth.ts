import { useCallback, useEffect, useState } from "react";
import { subscribeStorageChange } from "@repo/event-bus";
import { getAuth, setAuth } from "@repo/storage";
import type { AuthSession } from "@repo/types";
import { STORAGE_KEYS } from "@repo/types";

export function useAuth() {
  const [session, setSession] = useState<AuthSession | null>(null);

  const refresh = useCallback(() => {
    setSession(getAuth());
  }, []);

  useEffect(() => {
    refresh();
    return subscribeStorageChange((key) => {
      if (key === STORAGE_KEYS.auth) {
        refresh();
      }
    });
  }, [refresh]);

  const logout = useCallback(() => {
    setAuth(null);
  }, []);

  return { session, refresh, logout };
}
