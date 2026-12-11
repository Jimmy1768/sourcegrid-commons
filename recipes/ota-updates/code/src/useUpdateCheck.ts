import { useEffect, useRef, useState } from "react";
import { AppState } from "react-native";

import { checkForUpdate, type UpdateStatus } from "./updates";

// Checks for an update when the screen opens and each time the app comes to
// the foreground, at most once in CHECK_INTERVAL_MS. `ready` is true once an
// update is downloaded; the app then offers applyUpdate.
export const CHECK_INTERVAL_MS = 10 * 60 * 1000;

export function useUpdateCheck(now: () => number = Date.now): { status: UpdateStatus | null; ready: boolean } {
  const [status, setStatus] = useState<UpdateStatus | null>(null);
  const lastCheck = useRef<number | null>(null);
  const clock = useRef(now);
  clock.current = now;

  useEffect(() => {
    let active = true;
    const check = () => {
      const at = clock.current();
      if (lastCheck.current !== null && at - lastCheck.current < CHECK_INTERVAL_MS) return;
      lastCheck.current = at;
      void checkForUpdate().then((next) => {
        if (active) setStatus((previous) => (previous === "ready" ? previous : next));
      });
    };

    check();
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") check();
    });
    return () => {
      active = false;
      subscription.remove();
    };
  }, []);

  return { status, ready: status === "ready" };
}
