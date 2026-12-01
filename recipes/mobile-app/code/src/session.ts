import { useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";

// The phone keeps one thing about the person: the API token, in the device's
// secure store (the Keychain on iOS, the Keystore on Android). Not the
// password, not the person's details. Every function here is the whole of how
// the app reads, keeps or forgets it.
//
// If the secure store throws on read or write, the holder keeps the value in
// memory for this run and answers it from memory; a delete removes both.

const TOKEN_KEY = "api-token";

let memoryToken: string | null = null;

// The stored token, or null when no layer has put one on this phone.
export async function getToken(): Promise<string | null> {
  try {
    const stored = await SecureStore.getItemAsync(TOKEN_KEY);
    if (stored) return stored;
  } catch {
    // Fall through to the value in memory for this run.
  }
  return memoryToken;
}

export async function saveToken(token: string): Promise<void> {
  memoryToken = token;
  try {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  } catch {
    // Keep the value in memory for this run.
  }
}

export async function clearToken(): Promise<void> {
  memoryToken = null;
  try {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  } catch {
    // The store may still hold it; this run will no longer answer it.
  }
}

export type Session = { loading: boolean; token: string | null };

// What a screen asks when it opens: is a token stored? `loading` is true until
// the secure store has answered. A screen reads it again each time it opens,
// so saving and clearing need no shared state: they save or clear the token
// and navigate, and the next screen reads what is there.
export function useSession(): Session {
  const [session, setSession] = useState<Session>({ loading: true, token: null });

  useEffect(() => {
    let active = true;
    getToken()
      .catch(() => null)
      .then((token) => {
        if (active) setSession({ loading: false, token });
      });
    return () => {
      active = false;
    };
  }, []);

  return session;
}
