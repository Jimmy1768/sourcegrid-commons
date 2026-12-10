import { redeem } from "../src/pairing/redeem";

function answer(status: number, text: string) {
  return { ok: status >= 200 && status < 300, status, text: async () => text };
}

const code = "0123456789abcdef0123456789abcdef";
const good = { credential: "a-credential", dependent_id: 7, display_name: "Rosa" };

beforeEach(() => {
  process.env.EXPO_PUBLIC_API_URL = "http://192.168.1.20:3000";
  global.fetch = jest.fn();
});

test("a 200 with the one expected shape is success, against an http address", async () => {
  (global.fetch as jest.Mock).mockResolvedValue(answer(200, JSON.stringify(good)));

  await expect(redeem(code, "Phone", "ios")).resolves.toEqual({ result: "success", pairing: good });

  const [url, init] = (global.fetch as jest.Mock).mock.calls[0];
  expect(url).toBe("http://192.168.1.20:3000/api/v1/device_links");
  expect(init.method).toBe("POST");
  expect(JSON.parse(init.body)).toEqual({ code, device_name: "Phone", platform: "ios" });
  expect(init.headers.Authorization).toBeUndefined();
});

test("404, 500, an unreachable server, a body that does not parse and a missing field are invalid", async () => {
  const cases = [
    () => Promise.resolve(answer(404, JSON.stringify({ error: { code: "not_found", message: "Not found" } }))),
    () => Promise.resolve(answer(500, "")),
    () => Promise.reject(new TypeError("Network request failed")),
    () => Promise.resolve(answer(200, "not json")),
    ...(["credential", "dependent_id", "display_name"] as const).map((field) => {
      const { [field]: _left, ...rest } = good;
      return () => Promise.resolve(answer(200, JSON.stringify(rest)));
    }),
  ];
  for (const respond of cases) {
    (global.fetch as jest.Mock).mockImplementationOnce(respond);
    await expect(redeem(code, "Phone", "android")).resolves.toEqual({ result: "invalid" });
  }
});
