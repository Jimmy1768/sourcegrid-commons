import * as SecureStore from "expo-secure-store";

import { choose, forget, listPairings, savePairing } from "../src/pairing/holder";

jest.mock("expo-secure-store", () => {
  const store = new Map<string, string>();
  const state = { broken: false };
  const guard = () => {
    if (state.broken) throw new Error("secure store unavailable");
  };
  return {
    __store: store,
    __state: state,
    getItemAsync: jest.fn(async (key: string) => (guard(), store.get(key) ?? null)),
    setItemAsync: jest.fn(async (key: string, value: string) => (guard(), void store.set(key, value))),
    deleteItemAsync: jest.fn(async (key: string) => (guard(), void store.delete(key))),
  };
});

const mocked = SecureStore as unknown as { __store: Map<string, string>; __state: { broken: boolean } };
const rosa = { credential: "rosa-credential", dependent_id: 7, display_name: "Rosa" };
const ben = { credential: "ben-credential", dependent_id: 8, display_name: "Ben" };

beforeEach(async () => {
  mocked.__state.broken = false;
  mocked.__store.clear();
  for (const held of await listPairings()) await forget(held.dependent_id);
});

test("it saves, lists and forgets pairings, and replaces a Dependent already held", async () => {
  await savePairing(rosa);
  await savePairing(ben);
  await savePairing({ ...rosa, credential: "rosa-new" });

  expect(await listPairings()).toEqual([ben, { ...rosa, credential: "rosa-new" }]);
  expect(JSON.parse(mocked.__store.get("pairings")!)).toHaveLength(2);

  await forget(8);
  expect(await listPairings()).toEqual([{ ...rosa, credential: "rosa-new" }]);
});

test("an entry that does not parse is deleted and the others kept", async () => {
  mocked.__store.set("pairings", JSON.stringify([rosa, { credential: 3 }, "junk", ben]));

  expect(await listPairings()).toEqual([rosa, ben]);
  expect(JSON.parse(mocked.__store.get("pairings")!)).toEqual([rosa, ben]);
});

test("choose makes the Dependent's credential the base's token; forgetting the chosen one clears it", async () => {
  await savePairing(rosa);
  await savePairing(ben);

  expect(await choose(8)).toBe(true);
  expect(mocked.__store.get("api-token")).toBe("ben-credential");

  await forget(7);
  expect(mocked.__store.get("api-token")).toBe("ben-credential");
  await forget(8);
  expect(mocked.__store.has("api-token")).toBe(false);
  expect(await choose(8)).toBe(false);
});

test("when the secure store throws, the list is kept in memory for this run", async () => {
  mocked.__state.broken = true;

  await savePairing(rosa);
  expect(await listPairings()).toEqual([rosa]);
  expect(mocked.__store.has("pairings")).toBe(false);

  await forget(7);
  expect(await listPairings()).toEqual([]);
});
