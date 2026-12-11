import { useCallback, useEffect, useState } from "react";
import * as Notifications from "expo-notifications";

import type { PermissionAnswer } from "../permissions/state";

// The notification permission in the shape app-permissions' usePermission
// takes: the answer, and a function that asks. expo-notifications has no hook
// of its own, only getPermissionsAsync and requestPermissionsAsync; this is
// those two and nothing more.
export function useNotificationPermission(): [PermissionAnswer | null, () => Promise<PermissionAnswer>] {
  const [answer, setAnswer] = useState<PermissionAnswer | null>(null);

  useEffect(() => {
    let active = true;
    Notifications.getPermissionsAsync().then((now) => {
      if (active) setAnswer(now);
    });
    return () => {
      active = false;
    };
  }, []);

  const request = useCallback(async () => {
    const now = await Notifications.requestPermissionsAsync();
    setAnswer(now);
    return now;
  }, []);

  return [answer, request];
}
