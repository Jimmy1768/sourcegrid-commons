import { apiBaseUrl } from "../api";
import type { PickedFile } from "./pick";

// Sends a file to the API's uploads call (the api-file-uploads feature):
//
//   POST /api/v1/uploads   multipart, field "file", with the person's
//                          credential; 201 { id, filename, content_type,
//                          byte_size }
//
// at the base's configured address (src/api.ts). The base's client sends JSON
// only, so this one call is made with fetch itself, with the same address and
// the same Authorization header. A file over MAX_UPLOAD_BYTES, the server's
// default limit, is refused before anything is sent. Only a 201 with the
// fields read is success; a 413, a 401, any other answer and a server that
// cannot be reached are all `invalid`.

export const UPLOADS_PATH = "/uploads";
export const MAX_UPLOAD_BYTES = 10485760;

export type Uploaded = { id: number; filename: string; byte_size: number };
export type Sent = { result: "success"; upload: Uploaded } | { result: "invalid"; reason: "too_large" | "refused" | "unreachable" };

export async function sendUpload(file: PickedFile, credential: string): Promise<Sent> {
  if (file.size !== undefined && file.size > MAX_UPLOAD_BYTES) return { result: "invalid", reason: "too_large" };

  const form = new FormData();
  // React Native's FormData takes a file as { uri, name, type }.
  form.append("file", { uri: file.uri, name: file.name, type: file.mimeType } as unknown as Blob);

  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl()}/api/v1${UPLOADS_PATH}`, {
      method: "POST",
      headers: { Accept: "application/json", Authorization: `Bearer ${credential}` },
      body: form,
    });
  } catch {
    return { result: "invalid", reason: "unreachable" };
  }
  if (response.status !== 201) return { result: "invalid", reason: response.status === 413 ? "too_large" : "refused" };

  try {
    const body = (await response.json()) as Partial<Uploaded>;
    if (typeof body.id !== "number" || typeof body.filename !== "string" || typeof body.byte_size !== "number") {
      return { result: "invalid", reason: "refused" };
    }
    return { result: "success", upload: { id: body.id, filename: body.filename, byte_size: body.byte_size } };
  } catch {
    return { result: "invalid", reason: "refused" };
  }
}
