import AsyncStorage from "@react-native-async-storage/async-storage";

import { ApiError, request } from "../src/api";
import { OUTBOX_LIMIT, OutboxFullError, enqueue, flush, pending } from "../src/offline/outbox";

jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);
jest.mock("expo-secure-store", () => ({ getItemAsync: jest.fn(), setItemAsync: jest.fn(), deleteItemAsync: jest.fn() }));
jest.mock("../src/api", () => ({ ...jest.requireActual("../src/api"), request: jest.fn() }));

const answer = request as jest.Mock;
const rosa = { token: "rosa-credential" };
const write = (n: number) => ({ method: "POST" as const, path: "/notes", body: { n } });
const sentBodies = () => answer.mock.calls.map(([, , options]) => options.body.n);

beforeEach(async () => {
  await AsyncStorage.clear();
  answer.mockReset();
});

test("flush sends in the order the writes were made, with the person's credential", async () => {
  for (const n of [1, 2, 3]) await enqueue(write(n), rosa);
  answer.mockResolvedValue({});

  const result = await flush(rosa);

  expect(sentBodies()).toEqual([1, 2, 3]);
  expect(answer.mock.calls[0]).toEqual(["POST", "/notes", { body: { n: 1 }, token: "rosa-credential" }]);
  expect(result.sent).toBe(3);
  expect(await pending(rosa)).toEqual([]);
});

test("no signal stops flush and keeps that write and the rest, and a flush after reconnect empties it", async () => {
  for (const n of [1, 2, 3]) await enqueue(write(n), rosa);
  answer.mockResolvedValueOnce({}).mockRejectedValueOnce(new ApiError(0, "network", "Could not reach the server."));

  const offline = await flush(rosa);

  expect(sentBodies()).toEqual([1, 2]);
  expect(offline.stoppedBy?.status).toBe(0);
  expect(await pending(rosa)).toEqual([write(2), write(3)]);

  answer.mockReset();
  answer.mockResolvedValue({});
  await flush(rosa);

  expect(sentBodies()).toEqual([2, 3]);
  expect(await pending(rosa)).toEqual([]);
});

test("a write the server refuses with a 400 is dropped, and flush goes on", async () => {
  for (const n of [1, 2]) await enqueue(write(n), rosa);
  answer.mockRejectedValueOnce(new ApiError(400, "bad_request", "Missing parameter: n")).mockResolvedValueOnce({});

  const result = await flush(rosa);

  expect(result.dropped.map((d) => d.write)).toEqual([write(1)]);
  expect(result.sent).toBe(1);
  expect(await pending(rosa)).toEqual([]);
});

test("a 401 stops flush and keeps the write", async () => {
  for (const n of [1, 2]) await enqueue(write(n), rosa);
  answer.mockRejectedValueOnce(new ApiError(401, "unauthorized", "A valid token is needed"));

  const result = await flush(rosa);

  expect(result.stoppedBy?.status).toBe(401);
  expect(result.dropped).toEqual([]);
  expect(await pending(rosa)).toEqual([write(1), write(2)]);
});

test("the outbox refuses one write past its limit, by name, and drops none", async () => {
  for (let n = 1; n <= OUTBOX_LIMIT; n++) await enqueue(write(n), rosa);

  await expect(enqueue(write(OUTBOX_LIMIT + 1), rosa)).rejects.toBeInstanceOf(OutboxFullError);

  const held = await pending(rosa);
  expect(held[0]).toEqual(write(1));
  expect(held[held.length - 1]).toEqual(write(OUTBOX_LIMIT));
  expect(held).toHaveLength(OUTBOX_LIMIT);
});

test("another person's writes are not sent with this person's credential", async () => {
  await enqueue(write(1), { token: "ben-credential" });
  await enqueue(write(2), rosa);
  answer.mockResolvedValue({});

  await flush(rosa);

  expect(sentBodies()).toEqual([2]);
  expect(await pending({ token: "ben-credential" })).toEqual([write(1)]);
});
