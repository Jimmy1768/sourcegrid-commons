import * as Notifications from "expo-notifications";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

import { ApiError, postJson, request } from "../src/api";
import { NoProjectIdError, PUSH_TOKEN_ID_KEY, registerForPush, unregisterPush } from "../src/push/register";

jest.mock("expo-notifications", () => ({
  AndroidImportance: { DEFAULT: 3 },
  getPermissionsAsync: jest.fn(),
  setNotificationChannelAsync: jest.fn(async () => null),
  getExpoPushTokenAsync: jest.fn(async () => ({ type: "expo", data: "ExponentPushToken[test-address]" })),
}));
jest.mock("expo-constants", () => ({
  __esModule: true,
  default: { deviceName: "Test phone", expoConfig: { extra: { eas: { projectId: "test-project-id" } } } },
}));
jest.mock("expo-secure-store", () => {
  const store = new Map<string, string>();
  return {
    __store: store,
    getItemAsync: jest.fn(async (key: string) => store.get(key) ?? null),
    setItemAsync: jest.fn(async (key: string, value: string) => void store.set(key, value)),
    deleteItemAsync: jest.fn(async (key: string) => void store.delete(key)),
  };
});
jest.mock("../src/api", () => ({ ...jest.requireActual("../src/api"), postJson: jest.fn(), request: jest.fn() }));

const constants = jest.requireMock("expo-constants").default;
const store = (SecureStore as unknown as { __store: Map<string, string> }).__store;
const permission = Notifications.getPermissionsAsync as jest.Mock;
const post = postJson as jest.Mock;
const call = request as jest.Mock;

beforeEach(() => {
  jest.clearAllMocks();
  store.clear();
  post.mockReset();
  call.mockReset();
  permission.mockResolvedValue({ granted: true, status: "granted", canAskAgain: true });
  constants.expoConfig = { extra: { eas: { projectId: "test-project-id" } } };
  Platform.OS = "ios";
});

test("a denied permission makes no call", async () => {
  permission.mockResolvedValue({ granted: false, status: "denied", canAskAgain: true });

  expect(await registerForPush("credential")).toEqual({ result: "denied" });
  expect(Notifications.getExpoPushTokenAsync).not.toHaveBeenCalled();
  expect(post).not.toHaveBeenCalled();
});

test("a granted permission makes one POST with the three fields, and keeps the id", async () => {
  post.mockResolvedValue({ id: 7, platform: "ios", device_name: "Test phone" });

  expect(await registerForPush("credential")).toEqual({ result: "success", id: 7 });
  expect(Notifications.getExpoPushTokenAsync).toHaveBeenCalledWith({ projectId: "test-project-id" });
  expect(post).toHaveBeenCalledTimes(1);
  expect(post).toHaveBeenCalledWith(
    "/push_tokens",
    { token: "ExponentPushToken[test-address]", platform: "ios", device_name: "Test phone" },
    "credential"
  );
  expect(store.get(PUSH_TOKEN_ID_KEY)).toBe("7");
});

test("on Android, the default channel is made before the address is asked for", async () => {
  Platform.OS = "android";
  post.mockResolvedValue({ id: 8 });

  await registerForPush("credential");

  expect(Notifications.setNotificationChannelAsync).toHaveBeenCalledWith("default", expect.objectContaining({ name: expect.any(String) }));
  expect(post.mock.calls[0][1].platform).toBe("android");
});

test("a missing projectId throws the named error and makes no call", async () => {
  constants.expoConfig = { extra: {} };

  await expect(registerForPush("credential")).rejects.toBeInstanceOf(NoProjectIdError);
  await expect(registerForPush("credential")).rejects.toThrow("no projectId");
  expect(permission).not.toHaveBeenCalled();
  expect(post).not.toHaveBeenCalled();
});

test("a failed POST is invalid and keeps no id", async () => {
  post.mockRejectedValue(new ApiError(0, "network", "Could not reach the server."));

  expect(await registerForPush("credential")).toEqual({ result: "invalid" });
  expect(store.has(PUSH_TOKEN_ID_KEY)).toBe(false);
});

test("unregister sends DELETE for the kept id and clears the key", async () => {
  store.set(PUSH_TOKEN_ID_KEY, "7");
  call.mockResolvedValue(null);

  expect(await unregisterPush("credential")).toBe("success");
  expect(call).toHaveBeenCalledWith("DELETE", "/push_tokens/7", { token: "credential" });
  expect(store.has(PUSH_TOKEN_ID_KEY)).toBe(false);
});

test("unregister keeps the id when the server cannot be reached", async () => {
  store.set(PUSH_TOKEN_ID_KEY, "7");
  call.mockRejectedValue(new ApiError(0, "network", "Could not reach the server."));

  expect(await unregisterPush("credential")).toBe("invalid");
  expect(store.get(PUSH_TOKEN_ID_KEY)).toBe("7");
});
