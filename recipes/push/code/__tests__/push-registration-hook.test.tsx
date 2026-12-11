import { renderHook, waitFor } from "@testing-library/react-native";
import * as Notifications from "expo-notifications";

import { postJson } from "../src/api";
import { usePushRegistration } from "../src/push/usePushRegistration";

jest.mock("expo-notifications", () => ({
  AndroidImportance: { DEFAULT: 3 },
  getPermissionsAsync: jest.fn(),
  requestPermissionsAsync: jest.fn(),
  setNotificationChannelAsync: jest.fn(async () => null),
  getExpoPushTokenAsync: jest.fn(async () => ({ type: "expo", data: "ExponentPushToken[test-address]" })),
}));
jest.mock("expo-constants", () => ({
  __esModule: true,
  default: { deviceName: "Test phone", expoConfig: { extra: { eas: { projectId: "test-project-id" } } } },
}));
jest.mock("expo-secure-store", () => ({ getItemAsync: jest.fn(), setItemAsync: jest.fn(), deleteItemAsync: jest.fn() }));
jest.mock("../src/api", () => ({ ...jest.requireActual("../src/api"), postJson: jest.fn(async () => ({ id: 3 })) }));

const granted = { granted: true, status: "granted", canAskAgain: true };
const denied = { granted: false, status: "denied", canAskAgain: false };

beforeEach(() => jest.clearAllMocks());

test("signed in with permission granted, it registers once", async () => {
  (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue(granted);

  const { result, rerender } = renderHook(({ credential }) => usePushRegistration(credential), {
    initialProps: { credential: "credential" as string | null },
  });

  await waitFor(() => expect(result.current.registered).toEqual({ result: "success", id: 3 }));
  rerender({ credential: "credential" });
  expect(postJson).toHaveBeenCalledTimes(1);
});

test("signed out, or with permission denied, it registers nothing", async () => {
  (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue(granted);
  const signedOut = renderHook(() => usePushRegistration(null));
  await waitFor(() => expect(signedOut.result.current.permission.state).toBe("ready"));

  (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue(denied);
  const refused = renderHook(() => usePushRegistration("credential"));
  await waitFor(() => expect(refused.result.current.permission.state).toBe("blocked"));

  expect(postJson).not.toHaveBeenCalled();
});
