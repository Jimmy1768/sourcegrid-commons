import * as Updates from "expo-updates";

import { applyUpdate, checkForUpdate } from "../src/updates";

const mockUpdates = { enabled: true };

// A getter, so each test can turn updates off after the module is imported.
jest.mock("expo-updates", () => ({
  get isEnabled() {
    return mockUpdates.enabled;
  },
  checkForUpdateAsync: jest.fn(),
  fetchUpdateAsync: jest.fn(async () => ({ isNew: true })),
  reloadAsync: jest.fn(async () => undefined),
}));

const check = Updates.checkForUpdateAsync as jest.Mock;

beforeEach(() => {
  jest.clearAllMocks();
  mockUpdates.enabled = true;
});

test("with updates off, it is disabled and asks nothing", async () => {
  mockUpdates.enabled = false;

  expect(await checkForUpdate()).toBe("disabled");
  expect(check).not.toHaveBeenCalled();
  expect(Updates.fetchUpdateAsync).not.toHaveBeenCalled();
});

test("no newer update is none, and nothing is downloaded", async () => {
  check.mockResolvedValue({ isAvailable: false });

  expect(await checkForUpdate()).toBe("none");
  expect(Updates.fetchUpdateAsync).not.toHaveBeenCalled();
});

test("a newer update is downloaded and ready, and the app is not restarted", async () => {
  check.mockResolvedValue({ isAvailable: true });

  expect(await checkForUpdate()).toBe("ready");
  expect(Updates.fetchUpdateAsync).toHaveBeenCalledTimes(1);
  expect(Updates.reloadAsync).not.toHaveBeenCalled();
});

test("a failed check or download is error", async () => {
  check.mockRejectedValueOnce(new Error("no connection"));
  expect(await checkForUpdate()).toBe("error");

  check.mockResolvedValueOnce({ isAvailable: true });
  (Updates.fetchUpdateAsync as jest.Mock).mockRejectedValueOnce(new Error("download failed"));
  expect(await checkForUpdate()).toBe("error");
});

test("applyUpdate restarts the app on the update", async () => {
  await applyUpdate();

  expect(Updates.reloadAsync).toHaveBeenCalledTimes(1);
});
