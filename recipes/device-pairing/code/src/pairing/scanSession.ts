import { readCode } from "./code";
import type { Pairing, Redeemed } from "./redeem";

// One camera session. The first scan locks it until the answer comes; a
// second scan while locked is ignored. A code that does not read ends it as
// `invalid` without a call; otherwise the redeem decides, and only `success`
// saves the pairing. The session then stays ended until `reset`, which the
// screen calls when it closes or when the person scans again.

export type ScanState = "scanning" | "validating" | "success" | "invalid";

export type ScanSession = {
  readonly state: ScanState;
  readonly pairing: Pairing | null;
  scan(text: string): Promise<ScanState | null>;
  reset(): void;
};

export function createScanSession(deps: {
  redeem: (code: string) => Promise<Redeemed>;
  save: (pairing: Pairing) => Promise<void>;
}): ScanSession {
  let state: ScanState = "scanning";
  let pairing: Pairing | null = null;

  return {
    get state() {
      return state;
    },
    get pairing() {
      return pairing;
    },
    async scan(text) {
      if (state !== "scanning") return null;

      const reading = readCode(text);
      if (!reading.ok) {
        state = "invalid";
        return state;
      }

      state = "validating";
      const answer = await deps.redeem(reading.code);
      if (answer.result === "success") {
        await deps.save(answer.pairing);
        pairing = answer.pairing;
        state = "success";
      } else {
        state = "invalid";
      }
      return state;
    },
    reset() {
      state = "scanning";
      pairing = null;
    },
  };
}
