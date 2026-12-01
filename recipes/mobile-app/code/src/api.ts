import Constants from "expo-constants";

// The small client for the API the phone app talks to: the api-service base,
// with or without a feature laid on it. One function for each call the app
// makes. Every function takes the credential it needs as an argument, so this
// file keeps no state; src/session.ts keeps the credential.

export type User = { id: number; email_address: string };
export type Item = { id: number; name: string };
export type Page<T> = { items: T[]; page: number; size: number; total: number; pages: number };

type ErrorBody = { error?: { code?: string; message?: string } };

// Every error the API answers has one shape, { error: { code, message } }. A
// call that fails throws this, with the HTTP status. A status of 0 means the
// API could not be reached at all.
export class ApiError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

// Where the API is. EXPO_PUBLIC_API_URL, when it is set, names it whole. When
// it is not, the API is taken to run on the computer that serves the app to
// the phone, on port 3000, which is where `bin/dev` of api-service starts it.
export function apiBaseUrl(): string {
  const named = process.env.EXPO_PUBLIC_API_URL;
  if (named) return named.replace(/\/+$/, "");

  const host = Constants.expoConfig?.hostUri?.split(":")[0];
  return `http://${host || "localhost"}:3000`;
}

function parse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

// The one request helper underneath every call. Exported so a feature laid on
// this base can make calls whose verbs are not POST, without keeping its own
// copy of the error handling.
export async function request(
  method: string,
  path: string,
  options: { token?: string; body?: unknown } = {}
): Promise<unknown> {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (options.token) headers.Authorization = `Bearer ${options.token}`;

  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl()}/api/v1${path}`, {
      method,
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });
  } catch {
    throw new ApiError(0, "network", "Could not reach the server. Check its address and that the API is running.");
  }

  const text = await response.text();
  const data = text ? parse(text) : null;

  if (!response.ok) {
    const error = (data as ErrorBody | null)?.error;
    throw new ApiError(
      response.status,
      error?.code ?? "error",
      error?.message ?? `The request failed (${response.status})`
    );
  }
  return data;
}

// GET /api/v1/status: whether the API is up. Needs no token.
export async function fetchStatus(): Promise<{ status: string; version: string }> {
  return (await request("GET", "/status")) as { status: string; version: string };
}

// POST to an API path with a JSON body, reading the API's one error shape.
// The body is sent as JSON and the answer is returned parsed; a failed call
// throws ApiError with the HTTP status and the API's code.
export async function postJson(path: string, body: unknown, token?: string): Promise<unknown> {
  return request("POST", path, { body, token });
}

// GET one page of a paged API list. The answer has the same shape for every
// list: { items, page, size, total, pages }.
export async function getPage<T>(path: string, page = 1, token?: string): Promise<Page<T>> {
  const separator = path.includes("?") ? "&" : "?";
  return (await request("GET", `${path}${separator}page=${page}`, { token })) as Page<T>;
}
