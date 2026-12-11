import { act, renderHook } from "@testing-library/react-native";
import { AppState } from "react-native";

import { ApiError, fetchStatus } from "../src/api";
import { noteCall, useOnline } from "../src/offline/useOnline";

jest.mock("expo-secure-store", () => ({ getItemAsync: jest.fn(), setItemAsync: jest.fn(), deleteItemAsync: jest.fn() }));
jest.mock("../src/api", () => ({ ...jest.requireActual("../src/api"), fetchStatus: jest.fn() }));

const status = fetchStatus as jest.Mock;
let appStateListener: (state: string) => void = () => undefined;

beforeEach(() => {
  status.mockReset();
  jest.spyOn(AppState, "addEventListener").mockImplementation((_type, listener) => {
    appStateListener = listener as (state: string) => void;
    return { remove: jest.fn() } as unknown as ReturnType<typeof AppState.addEventListener>;
  });
  noteCall(true);
});

test("the hook follows the last call, and calls onOnline when the API is reached again", () => {
  const onOnline = jest.fn();
  const { result } = renderHook(() => useOnline({ onOnline }));
  expect(result.current).toBe(true);

  act(() => noteCall(false));
  expect(result.current).toBe(false);
  expect(onOnline).not.toHaveBeenCalled();

  act(() => noteCall(true));
  expect(result.current).toBe(true);
  expect(onOnline).toHaveBeenCalledTimes(1);
});

test("coming to the foreground asks the status call, and no signal there is offline", async () => {
  const onOnline = jest.fn();
  const { result } = renderHook(() => useOnline({ onOnline }));

  status.mockRejectedValueOnce(new ApiError(0, "network", "Could not reach the server."));
  await act(async () => appStateListener("active"));
  expect(result.current).toBe(false);

  status.mockResolvedValueOnce({ status: "ok", version: "1" });
  await act(async () => appStateListener("active"));
  expect(result.current).toBe(true);
  expect(onOnline).toHaveBeenCalled();
  expect(status).toHaveBeenCalledTimes(2);
});
