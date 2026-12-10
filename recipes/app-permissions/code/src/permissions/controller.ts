import type { PermissionState } from "./state";

// When the system prompt is asked, for one screen.
//
// - It is asked once, when the screen opens and the status is `undetermined`,
//   and not again on its own.
// - After a denial, a retry asks again; a retry is offered only while the
//   screen is open and the state is `denied`.
// - Closing the screen resets this, so the next open may ask once.
//
// Each method returns true when it asked.

export type AskOnce = {
  open(status: string | undefined, request: () => unknown): boolean;
  retry(state: PermissionState, request: () => unknown): boolean;
  close(): void;
};

export function createAskOnce(): AskOnce {
  let isOpen = false;
  let asked = false;

  return {
    open(status, request) {
      isOpen = true;
      if (asked || status !== "undetermined") return false;
      asked = true;
      request();
      return true;
    },
    retry(state, request) {
      if (!isOpen || state !== "denied") return false;
      request();
      return true;
    },
    close() {
      isOpen = false;
      asked = false;
    },
  };
}
