import AsyncStorage from "@react-native-async-storage/async-storage";

import { ApiError, request } from "../api";
import { getToken } from "../session";
import { identityOf } from "./identity";
import { noteCall } from "./useOnline";

// What the app last read, kept on the phone and shown at once. cachedGet
// answers the kept copy straight away, when there is one, and asks the API
// for a fresh one, which replaces it. With no signal, the fresh answer is the
// kept copy, and nothing throws.
//
// Each copy is kept under the API path and the identity of the credential
// the call was made with, so one person on a shared phone never reads what
// another read. Clearing clears only the copies of the credential named.

const PREFIX = "offline-cache:";

export type CachedRead<T> = {
  // The kept copy, or null when there is none.
  cached: T | null;
  // The API's answer, kept for next time. With no signal, the kept copy. Any
  // other failure (a 401, a 404) rejects, as the base client throws it.
  fresh: Promise<T | null>;
};

function keyFor(identity: string, path: string): string {
  return `${PREFIX}${identity}:${path}`;
}

async function readKept<T>(key: string): Promise<T | null> {
  try {
    const text = await AsyncStorage.getItem(key);
    return text ? (JSON.parse(text) as T) : null;
  } catch {
    return null;
  }
}

async function tokenFrom(options: { token?: string | null }): Promise<string | null> {
  return options.token !== undefined ? options.token : getToken();
}

export async function cachedGet<T>(path: string, options: { token?: string | null } = {}): Promise<CachedRead<T>> {
  const token = await tokenFrom(options);
  const key = keyFor(identityOf(token), path);
  const cached = await readKept<T>(key);

  const fresh = (async () => {
    try {
      const data = (await request("GET", path, { token: token ?? undefined })) as T;
      noteCall(true);
      try {
        await AsyncStorage.setItem(key, JSON.stringify(data));
      } catch {
        // A copy that cannot be kept is read fresh next time.
      }
      return data;
    } catch (error) {
      if (error instanceof ApiError && error.status === 0) {
        noteCall(false);
        return cached;
      }
      noteCall(true);
      throw error;
    }
  })();
  // A screen that shows only the kept copy may never read `fresh`; marking it
  // handled keeps its rejection from being reported as unhandled. A caller
  // that awaits it still gets the rejection.
  fresh.catch(() => undefined);

  return { cached, fresh };
}

// Removes the kept copies of the credential named, or of the one held now.
// Another person's copies are left as they are.
export async function clearCache(options: { token?: string | null } = {}): Promise<void> {
  const own = `${PREFIX}${identityOf(await tokenFrom(options))}:`;
  const keys = (await AsyncStorage.getAllKeys()).filter((key) => key.startsWith(own));
  if (keys.length) await AsyncStorage.multiRemove(keys);
}
