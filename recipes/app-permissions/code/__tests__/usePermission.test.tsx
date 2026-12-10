import { act, renderHook } from "@testing-library/react-native";

import { usePermission } from "../src/permissions/usePermission";
import type { PermissionAnswer } from "../src/permissions/state";

// The camera is the worked example. Its Expo hook, useCameraPermissions, gives
// [answer, request]; here both are plain values, so no camera is needed.
const undetermined: PermissionAnswer = { granted: false, status: "undetermined", canAskAgain: true };
const denied: PermissionAnswer = { granted: false, status: "denied", canAskAgain: true };
const blocked: PermissionAnswer = { granted: false, status: "denied", canAskAgain: false };
const granted: PermissionAnswer = { granted: true, status: "granted", canAskAgain: true };

test("it asks once when the screen opens with the status undetermined", () => {
  const request = jest.fn();
  const { result, rerender } = renderHook(({ answer }) => usePermission(answer, request), {
    initialProps: { answer: undetermined },
  });

  expect(request).toHaveBeenCalledTimes(1);
  rerender({ answer: undetermined });
  expect(request).toHaveBeenCalledTimes(1);
  expect(result.current.state).toBe("denied");
});

test("it waits for the first answer, then asks once", () => {
  const request = jest.fn();
  const { result, rerender } = renderHook(
    ({ answer }: { answer: PermissionAnswer | null }) => usePermission(answer, request),
    { initialProps: { answer: null as PermissionAnswer | null } }
  );

  expect(result.current.state).toBe("loading");
  expect(request).not.toHaveBeenCalled();
  rerender({ answer: undetermined });
  expect(request).toHaveBeenCalledTimes(1);
});

test("after a denial it does not ask again on its own; retry asks", () => {
  const request = jest.fn();
  const { result, rerender } = renderHook(({ answer }) => usePermission(answer, request), {
    initialProps: { answer: undetermined },
  });
  rerender({ answer: denied });
  expect(request).toHaveBeenCalledTimes(1);

  let asked = false;
  act(() => {
    asked = result.current.retry();
  });
  expect(asked).toBe(true);
  expect(request).toHaveBeenCalledTimes(2);
});

test("a blocked or granted permission is not asked for", () => {
  const request = jest.fn();
  const { result, rerender } = renderHook(({ answer }) => usePermission(answer, request), {
    initialProps: { answer: blocked },
  });
  expect(result.current.state).toBe("blocked");
  expect(result.current.retry()).toBe(false);

  rerender({ answer: granted });
  expect(result.current.state).toBe("ready");
  expect(request).not.toHaveBeenCalled();
});

test("leaving the screen resets it, so the next open asks once", () => {
  const request = jest.fn();
  const first = renderHook(() => usePermission(undetermined, request));
  first.unmount();
  renderHook(() => usePermission(undetermined, request));

  expect(request).toHaveBeenCalledTimes(2);
});
