// The code a pairing QR carries: plain text, exactly 32 hexadecimal
// characters, good once and for ten minutes. It carries no address and no
// link. The scanned text is trimmed; anything else is refused here without
// calling the server. Whether a well-formed code is good, only the server says.

export type CodeReading = { ok: true; code: string } | { ok: false; reason: "invalid" };

const CODE = /^[0-9a-f]{32}$/i;

export function readCode(scanned: string | null | undefined): CodeReading {
  const code = (scanned ?? "").trim();
  return CODE.test(code) ? { ok: true, code } : { ok: false, reason: "invalid" };
}
