import { useCallback, useEffect, useState } from "react";
import { subscribeStorageChange } from "@repo/event-bus";
import { getSettings, setSettings } from "@repo/storage";
import type { UserSettings } from "@repo/types";
import { STORAGE_KEYS } from "@repo/types";

export function useSettings() {
  const [settings, setLocalSettings] = useState<UserSettings>({
    emailNotifications: true,
    smsNotifications: false,
    marketingEmails: true,
  });

  const refresh = useCallback(() => {
    setLocalSettings(getSettings());
  }, []);

  useEffect(() => {
    refresh();
    return subscribeStorageChange((key) => {
      if (key === STORAGE_KEYS.settings) {
        refresh();
      }
    });
  }, [refresh]);

  const save = useCallback((next: UserSettings) => {
    setSettings(next);
    setLocalSettings(next);
  }, []);

  return { settings, save, refresh };
}
