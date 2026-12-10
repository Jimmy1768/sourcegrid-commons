import { permissionState } from "../src/permissions/state";

test("no answer yet is loading", () => {
  expect(permissionState(null)).toBe("loading");
  expect(permissionState(undefined)).toBe("loading");
});

test("a granted answer is ready", () => {
  expect(permissionState({ granted: true, status: "granted", canAskAgain: true })).toBe("ready");
  expect(permissionState({ granted: true, status: "granted", canAskAgain: false })).toBe("ready");
});

test("not granted, and the system can ask again, is denied", () => {
  expect(permissionState({ granted: false, status: "denied", canAskAgain: true })).toBe("denied");
  expect(permissionState({ granted: false, status: "undetermined", canAskAgain: true })).toBe("denied");
});

test("not granted, and the system will not ask again, is blocked", () => {
  expect(permissionState({ granted: false, status: "denied", canAskAgain: false })).toBe("blocked");
});
