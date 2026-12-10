import * as SecureStore from "expo-secure-store";

import { listPairings, savePairing } from "../src/pairing/holder";
import { redeem } from "../src/pairing/redeem";
import { createScanSession } from "../src/pairing/scanSession";

jest.mock("expo-secure-store", () => {
  const store = new Map<string, string>();
  return {
    __store: store,
    getItemAsync: jest.fn(async (key: string) => store.get(key) ?? null),
    setItemAsync: jest.fn(async (key: string, value: string) => void store.set(key, value)),
    deleteItemAsync: jest.fn(async (key: string) => void store.delete(key)),
  };
});

const code = "0123456789abcdef0123456789abcdef";
const good = { credential: "a-credential", dependent_id: 7, display_name: "Rosa" };

beforeEach(() => {
  (SecureStore as unknown as { __store: Map<string, string> }).__store.clear();
  process.env.EXPO_PUBLIC_API_URL = "http://192.168.1.20:3000";
  global.fetch = jest.fn();
});

test("one scan locks the session; a second scan while locked is ignored", async () => {
  let answer!: (value: { result: "invalid" }) => void;
  const redeemer = jest.fn(() => new Promise<{ result: "invalid" }>((resolve) => (answer = resolve)));
  const session = createScanSession({ redeem: redeemer, save: jest.fn() });

  const first = session.scan(code);
  expect(session.state).toBe("validating");
  await expect(session.scan(code)).resolves.toBeNull();
  answer({ result: "invalid" });
  await expect(first).resolves.toBe("invalid");
  await expect(session.scan(code)).resolves.toBeNull();
  expect(redeemer).toHaveBeenCalledTimes(1);

  session.reset();
  expect(session.state).toBe("scanning");
});

test("a code that does not read ends the session invalid with no call", async () => {
  const redeemer = jest.fn();
  const save = jest.fn();
  const session = createScanSession({ redeem: redeemer, save });

  await expect(session.scan("https://example.com/pair")).resolves.toBe("invalid");
  expect(redeemer).not.toHaveBeenCalled();
  expect(save).not.toHaveBeenCalled();
});

function sessionWithServer() {
  return createScanSession({ redeem: (c) => redeem(c, "Phone", "ios"), save: savePairing });
}

test("a redeem answered 404, 500 or with a body that does not parse leaves nothing saved", async () => {
  for (const [status, text] of [[404, "{}"], [500, ""], [200, "not json"]] as const) {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: status === 200, status, text: async () => text });
    await expect(sessionWithServer().scan(code)).resolves.toBe("invalid");
  }
  expect(await listPairings()).toEqual([]);
});

test("a success saves the pairing", async () => {
  (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true, status: 200, text: async () => JSON.stringify(good) });

  const session = sessionWithServer();
  await expect(session.scan(code)).resolves.toBe("success");
  expect(session.pairing).toEqual(good);
  expect(await listPairings()).toEqual([good]);
});
