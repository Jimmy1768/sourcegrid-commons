import { useEffect, useRef, useState } from "react";
import { AppState } from "react-native";

import { ApiError, fetchStatus } from "../api";

// Whether the API was reached, from two things only: the answer of the last
// call the cache or the outbox made, and a status call each time the app
// comes to the foreground. No package reads the phone's network state; a
// phone on a network that cannot reach the API is offline here, which is
// what matters to the app.

let online = true;
const listeners = new Set<(online: boolean) => void>();

// Called after each call: `reached` is false only when the server could not
// be reached at all (the base client's status 0). Any answer, even an error,
// means it was reached.
export function noteCall(reached: boolean): void {
  if (reached === online) return;
  online = reached;
  for (const listener of [...listeners]) listener(online);
}

export function isOnline(): boolean {
  return online;
}

// Asks the API's status call whether it can be reached, and notes the answer.
export async function checkOnline(): Promise<boolean> {
  try {
    await fetchStatus();
    noteCall(true);
  } catch (error) {
    noteCall(!(error instanceof ApiError && error.status === 0));
  }
  return online;
}

// The hook a screen or the root layout reads. `onOnline` is called when the
// API is reached again after it was not, and each time the app comes to the
// foreground and reaches it: the moments to flush the outbox.
export function useOnline(options: { onOnline?: () => void } = {}): boolean {
  const [state, setState] = useState(online);
  const onOnline = useRef(options.onOnline);
  onOnline.current = options.onOnline;

  useEffect(() => {
    const listener = (now: boolean) => {
      setState(now);
      if (now) onOnline.current?.();
    };
    listeners.add(listener);
    setState(online);
    const subscription = AppState.addEventListener("change", (appState) => {
      if (appState !== "active") return;
      void checkOnline().then((reached) => {
        if (reached) onOnline.current?.();
      });
    });
    return () => {
      listeners.delete(listener);
      subscription.remove();
    };
  }, []);

  return state;
}
