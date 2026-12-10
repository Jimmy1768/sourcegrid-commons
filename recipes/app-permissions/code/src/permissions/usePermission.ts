import { useCallback, useEffect, useRef } from "react";

import { createAskOnce } from "./controller";
import { permissionState, type PermissionAnswer, type PermissionState } from "./state";

// Takes what an Expo permission hook gives, its answer and its request
// function, and returns the state, an `ask` that follows the ask-once
// controller, and a `retry`. The screen that calls it asks once when it opens
// with the status `undetermined`; leaving the screen resets that.
//
//   const [answer, request] = useCameraPermissions();
//   const permission = usePermission(answer, request);
//
// Any Expo permission hook serves: the camera's, the photo library's,
// location's, notifications'.

export type Permission = {
  state: PermissionState;
  ask: () => boolean;
  retry: () => boolean;
};

export function usePermission(
  answer: PermissionAnswer | null | undefined,
  request: () => unknown
): Permission {
  const controller = useRef(createAskOnce()).current;
  const state = permissionState(answer);
  const status = answer?.status;

  const ask = useCallback(() => controller.open(status, request), [controller, status, request]);
  const retry = useCallback(() => controller.retry(state, request), [controller, state, request]);

  // Once the first answer is in, the screen asks if the status is undetermined.
  useEffect(() => {
    if (status !== undefined) ask();
  }, [status, ask]);

  // Leaving the screen resets the controller, so the next open may ask once.
  useEffect(() => () => controller.close(), [controller]);

  return { state, ask, retry };
}
