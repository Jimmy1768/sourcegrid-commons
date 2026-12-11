import { useEffect, useRef, useState } from "react";

import { usePermission, type Permission } from "../permissions/usePermission";
import { registerForPush, type Registered } from "./register";
import { useNotificationPermission } from "./useNotificationPermission";

// Registers the phone for push once, when a person is signed in and the
// notification permission is granted. The permission is asked through
// app-permissions' usePermission, so its ask-once rule holds. `credential` is
// the signed-in person's, or null. A missing projectId comes back as `error`,
// a NoProjectIdError, so the project sees it while it builds.
export function usePushRegistration(credential: string | null): {
  permission: Permission;
  registered: Registered | null;
  error: Error | null;
} {
  const [answer, request] = useNotificationPermission();
  const permission = usePermission(answer, request);
  const [registered, setRegistered] = useState<Registered | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const done = useRef<string | null>(null);

  useEffect(() => {
    if (!credential || permission.state !== "ready" || done.current === credential) return;
    done.current = credential;
    registerForPush(credential).then(setRegistered, (caught: Error) => setError(caught));
  }, [credential, permission.state]);

  return { permission, registered, error };
}
