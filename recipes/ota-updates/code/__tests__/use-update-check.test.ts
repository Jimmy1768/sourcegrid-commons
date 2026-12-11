import { act, renderHook, waitFor } from "@testing-library/react-native";
import { AppState } from "react-native";
import * as Updates from "expo-updates";

import { CHECK_INTERVAL_MS, useUpdateCheck } from "../src/useUpdateCheck";

jest.mock("expo-updates", () => ({
  isEnabled: true,
  checkForUpdateAsync: jest.fn(async () => ({ isAvailable: true })),
  fetchUpdateAsync: jest.fn(async () => ({ isNew: true })),
  reloadAsync: jest.fn(),
}));

let foreground: (state: string) => void = () => undefined;

beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(AppState, "addEventListener").mockImplementation((_type, listener) => {
    foreground = listener as (state: string) => void;
    return { remove: jest.fn() } as unknown as ReturnType<typeof AppState.addEventListener>;
  });
});

test("it checks once in the window, again after it, and says ready", async () => {
  let clock = 1_000_000;
  const { result } = renderHook(() => useUpdateCheck(() => clock));

  await waitFor(() => expect(result.current.ready).toBe(true));
  expect(Updates.checkForUpdateAsync).toHaveBeenCalledTimes(1);

  clock += CHECK_INTERVAL_MS - 1;
  await act(async () => foreground("active"));
  expect(Updates.checkForUpdateAsync).toHaveBeenCalledTimes(1);

  clock += 1;
  await act(async () => foreground("active"));
  expect(Updates.checkForUpdateAsync).toHaveBeenCalledTimes(2);
  expect(Updates.reloadAsync).not.toHaveBeenCalled();
});
