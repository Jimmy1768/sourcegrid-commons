import { postJson } from "../api";

// The redeem: POST /api/v1/device_links with { code, device_name, platform },
// with no sign-in. The one answer read as confirmation is a 200 whose body is
// { credential, dependent_id, display_name }. A 404 (a used, expired or
// unknown code), any other status, a server that cannot be reached (status 0),
// a body that does not parse and a body missing a field are all `invalid`.
// The call goes to the base's configured address (src/api.ts), which a
// development build may name over plain http on the local network.

export const DEVICE_LINKS_PATH = "/device_links";

// The request header that names which Dependent a call means, for a device
// that holds several. Its value is the project's own.
export const DEPENDENT_HEADER = "X-Dependent-Id";

export type Pairing = {
  credential: string;
  dependent_id: number | string;
  display_name: string;
};

export type Platform = "android" | "ios";

export type Redeemed = { result: "success"; pairing: Pairing } | { result: "invalid" };

export function asPairing(value: unknown): Pairing | null {
  if (!value || typeof value !== "object") return null;
  const { credential, dependent_id, display_name } = value as Record<string, unknown>;
  if (typeof credential !== "string" || credential === "") return null;
  if (typeof dependent_id !== "number" && typeof dependent_id !== "string") return null;
  if (typeof display_name !== "string") return null;
  return { credential, dependent_id, display_name };
}

export async function redeem(code: string, deviceName: string, platform: Platform): Promise<Redeemed> {
  try {
    const answer = await postJson(DEVICE_LINKS_PATH, { code, device_name: deviceName, platform });
    const pairing = asPairing(answer);
    return pairing ? { result: "success", pairing } : { result: "invalid" };
  } catch {
    return { result: "invalid" };
  }
}
