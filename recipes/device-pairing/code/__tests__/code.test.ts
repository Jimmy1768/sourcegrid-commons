import { readCode } from "../src/pairing/code";

const hex32 = "0123456789abcdef0123456789abcdef";

test("exactly 32 hexadecimal characters read, in any case, trimmed", () => {
  expect(readCode(hex32)).toEqual({ ok: true, code: hex32 });
  expect(readCode(hex32.toUpperCase())).toEqual({ ok: true, code: hex32.toUpperCase() });
  expect(readCode(`  ${hex32}\n`)).toEqual({ ok: true, code: hex32 });
});

test("anything else is refused as invalid", () => {
  for (const text of [
    `https://example.com/pair/${hex32}`,
    hex32.slice(0, 31),
    `${hex32}0`,
    `${hex32.slice(0, 31)}g`,
    "",
    null,
  ]) {
    expect(readCode(text)).toEqual({ ok: false, reason: "invalid" });
  }
});
