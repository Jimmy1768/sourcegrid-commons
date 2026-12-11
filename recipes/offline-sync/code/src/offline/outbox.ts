import AsyncStorage from "@react-native-async-storage/async-storage";

import { ApiError, request } from "../api";
import { getToken } from "../session";
import { identityOf } from "./identity";
import { noteCall } from "./useOnline";

// Writes made with no signal, kept in order under one AsyncStorage key and
// sent when a call next works. flush() sends the held person's writes in the
// order they were made, through the base client:
//
// - a write the server takes is removed;
// - a write the server refuses with a 4xx other than 401 is dropped, and
//   flush goes on: it will never be taken, and the result names it;
// - no signal (the base client's status 0), a 401 or a 5xx stops flush, and
//   that write and every one after it are kept for the next flush.
//
// At most OUTBOX_LIMIT writes wait. One more is refused with OutboxFullError,
// never dropped. A write is sent only with the credential of the person who
// made it: another person's wait until they are signed in again.

export const OUTBOX_KEY = "offline-outbox";
export const OUTBOX_LIMIT = 50;

export type Write = { method: "POST" | "PUT" | "PATCH" | "DELETE"; path: string; body?: unknown };
type Entry = Write & { owner: string };

export type FlushResult = {
  sent: number;
  dropped: { write: Write; error: ApiError }[];
  kept: number;
  stoppedBy: ApiError | null;
};

export class OutboxFullError extends Error {
  constructor() {
    super(`The outbox holds ${OUTBOX_LIMIT} writes; send them before adding another.`);
    this.name = "OutboxFullError";
  }
}

// One outbox change at a time, so an enqueue never lands in the middle of a
// flush.
let line: Promise<unknown> = Promise.resolve();
function inLine<T>(work: () => Promise<T>): Promise<T> {
  const run = line.then(work, work);
  line = run.catch(() => undefined);
  return run;
}

async function load(): Promise<Entry[]> {
  const text = await AsyncStorage.getItem(OUTBOX_KEY);
  if (!text) return [];
  try {
    const entries = JSON.parse(text);
    return Array.isArray(entries) ? entries : [];
  } catch {
    return [];
  }
}

async function save(entries: Entry[]): Promise<void> {
  if (entries.length) await AsyncStorage.setItem(OUTBOX_KEY, JSON.stringify(entries));
  else await AsyncStorage.removeItem(OUTBOX_KEY);
}

async function tokenFrom(options: { token?: string | null }): Promise<string | null> {
  return options.token !== undefined ? options.token : getToken();
}

const asWrite = ({ method, path, body }: Entry): Write => ({ method, path, body });

export function enqueue(write: Write, options: { token?: string | null } = {}): Promise<void> {
  return inLine(async () => {
    const owner = identityOf(await tokenFrom(options));
    const entries = await load();
    if (entries.length >= OUTBOX_LIMIT) throw new OutboxFullError();
    entries.push({ method: write.method, path: write.path, body: write.body, owner });
    await save(entries);
  });
}

// The writes waiting for the person held now, in order.
export async function pending(options: { token?: string | null } = {}): Promise<Write[]> {
  const owner = identityOf(await tokenFrom(options));
  return (await load()).filter((entry) => entry.owner === owner).map(asWrite);
}

export function flush(options: { token?: string | null } = {}): Promise<FlushResult> {
  return inLine(async () => {
    const token = await tokenFrom(options);
    const owner = identityOf(token);
    const entries = await load();
    const result: FlushResult = { sent: 0, dropped: [], kept: 0, stoppedBy: null };
    const kept: Entry[] = [];

    for (let index = 0; index < entries.length; index++) {
      const entry = entries[index];
      if (result.stoppedBy || entry.owner !== owner) {
        kept.push(entry);
        continue;
      }
      try {
        await request(entry.method, entry.path, { body: entry.body, token: token ?? undefined });
        noteCall(true);
        result.sent += 1;
      } catch (caught) {
        const error = caught instanceof ApiError ? caught : new ApiError(0, "network", String(caught));
        noteCall(error.status !== 0);
        if (error.status >= 400 && error.status < 500 && error.status !== 401) {
          result.dropped.push({ write: asWrite(entry), error });
        } else {
          result.stoppedBy = error;
          kept.push(entry);
        }
      }
      // Kept after each write, so a flush cut short sends nothing twice.
      await save([...kept, ...entries.slice(index + 1)]);
    }

    result.kept = kept.filter((entry) => entry.owner === owner).length;
    return result;
  });
}
