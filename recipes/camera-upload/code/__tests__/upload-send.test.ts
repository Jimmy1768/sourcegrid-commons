import { MAX_UPLOAD_BYTES, sendUpload } from "../src/upload/send";

jest.mock("expo-constants", () => ({ __esModule: true, default: { expoConfig: { hostUri: "192.168.1.2:8081" } } }));

const file = { uri: "file:///photos/a.jpg", name: "a.jpg", mimeType: "image/jpeg", size: 2048 };
const answer = (status: number, body: unknown = {}) =>
  ({ status, json: async () => body }) as unknown as Response;

beforeEach(() => {
  global.fetch = jest.fn() as unknown as typeof fetch;
  delete process.env.EXPO_PUBLIC_API_URL;
});

test("it posts a multipart body with the field file, the credential, to the base's address", async () => {
  (global.fetch as jest.Mock).mockResolvedValue(answer(201, { id: 4, filename: "a.jpg", byte_size: 2048, content_type: "image/jpeg" }));

  const sent = await sendUpload(file, "credential");

  expect(sent).toEqual({ result: "success", upload: { id: 4, filename: "a.jpg", byte_size: 2048 } });
  const [url, init] = (global.fetch as jest.Mock).mock.calls[0];
  expect(url).toBe("http://192.168.1.2:3000/api/v1/uploads");
  expect(init.method).toBe("POST");
  expect(init.headers.Authorization).toBe("Bearer credential");
  expect(init.body).toBeInstanceOf(FormData);
  const parts = (init.body as FormData).getAll("file");
  expect(parts).toHaveLength(1);
});

test("a file over the limit makes no request", async () => {
  const sent = await sendUpload({ ...file, size: MAX_UPLOAD_BYTES + 1 }, "credential");

  expect(sent).toEqual({ result: "invalid", reason: "too_large" });
  expect(global.fetch).not.toHaveBeenCalled();
});

test("a 413, a 401 and an unreachable server are each invalid", async () => {
  (global.fetch as jest.Mock).mockResolvedValueOnce(answer(413));
  expect(await sendUpload(file, "credential")).toEqual({ result: "invalid", reason: "too_large" });

  (global.fetch as jest.Mock).mockResolvedValueOnce(answer(401, { error: { code: "unauthorized" } }));
  expect(await sendUpload(file, "credential")).toEqual({ result: "invalid", reason: "refused" });

  (global.fetch as jest.Mock).mockRejectedValueOnce(new TypeError("Network request failed"));
  expect(await sendUpload(file, "credential")).toEqual({ result: "invalid", reason: "unreachable" });
});

test("a 201 whose body lacks the fields is invalid", async () => {
  (global.fetch as jest.Mock).mockResolvedValue(answer(201, { id: 4 }));

  expect(await sendUpload(file, "credential")).toEqual({ result: "invalid", reason: "refused" });
});
