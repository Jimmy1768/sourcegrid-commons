import AsyncStorage from "@react-native-async-storage/async-storage";

import { ApiError, request } from "../src/api";
import { cachedGet, clearCache } from "../src/offline/cache";
import { isOnline, noteCall } from "../src/offline/useOnline";

jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);
jest.mock("expo-secure-store", () => ({ getItemAsync: jest.fn(), setItemAsync: jest.fn(), deleteItemAsync: jest.fn() }));
jest.mock("../src/api", () => ({ ...jest.requireActual("../src/api"), request: jest.fn() }));

const answer = request as jest.Mock;
const offline = () => new ApiError(0, "network", "Could not reach the server.");

beforeEach(async () => {
  await AsyncStorage.clear();
  answer.mockReset();
  noteCall(true);
});

test("cachedGet answers the kept copy first, then fresh data, and keeps the fresh data", async () => {
  answer.mockResolvedValueOnce({ name: "first" });
  const firstRead = await cachedGet("/items", { token: "rosa" });
  expect(firstRead.cached).toBeNull();
  expect(await firstRead.fresh).toEqual({ name: "first" });

  answer.mockResolvedValueOnce({ name: "second" });
  const secondRead = await cachedGet("/items", { token: "rosa" });
  expect(secondRead.cached).toEqual({ name: "first" });
  expect(await secondRead.fresh).toEqual({ name: "second" });

  answer.mockRejectedValueOnce(offline());
  const offlineRead = await cachedGet("/items", { token: "rosa" });
  expect(offlineRead.cached).toEqual({ name: "second" });
  await expect(offlineRead.fresh).resolves.toEqual({ name: "second" });
  expect(answer).toHaveBeenCalledWith("GET", "/items", { token: "rosa" });
});

test("with no signal, the fresh answer is the kept copy and nothing throws", async () => {
  answer.mockResolvedValueOnce({ name: "kept" });
  await (await cachedGet("/items", { token: "rosa" })).fresh;

  answer.mockRejectedValueOnce(offline());
  const read = await cachedGet("/items", { token: "rosa" });

  await expect(read.fresh).resolves.toEqual({ name: "kept" });
  expect(isOnline()).toBe(false);
});

test("an error the server answers is not hidden by the kept copy", async () => {
  answer.mockResolvedValueOnce({ name: "kept" });
  await (await cachedGet("/items", { token: "rosa" })).fresh;

  answer.mockRejectedValueOnce(new ApiError(401, "unauthorized", "A valid token is needed"));
  await expect((await cachedGet("/items", { token: "rosa" })).fresh).rejects.toMatchObject({ status: 401 });
});

test("two people's caches never mix, and clearing one leaves the other", async () => {
  answer.mockResolvedValueOnce({ owner: "rosa" });
  await (await cachedGet("/items", { token: "rosa-credential" })).fresh;

  answer.mockRejectedValueOnce(offline());
  const bens = await cachedGet("/items", { token: "ben-credential" });
  expect(bens.cached).toBeNull();
  expect(await bens.fresh).toBeNull();

  await clearCache({ token: "ben-credential" });
  await clearCache({ token: null });
  answer.mockRejectedValueOnce(offline());
  const rosas = await cachedGet("/items", { token: "rosa-credential" });
  expect(rosas.cached).toEqual({ owner: "rosa" });
  await expect(rosas.fresh).resolves.toEqual({ owner: "rosa" });

  const keys = await AsyncStorage.getAllKeys();
  expect(keys.some((key) => key.includes("rosa-credential"))).toBe(false);
});
