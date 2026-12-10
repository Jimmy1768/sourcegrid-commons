import * as SecureStore from "expo-secure-store";

import { clearToken, getToken, saveToken } from "../session";
import { asPairing, type Pairing } from "./redeem";

// The Dependents this device holds: a JSON list under the secure-store key
// `pairings`, each entry { credential, dependent_id, display_name }. If the
// secure store throws, the list is kept in memory for this run and answered
// from memory; a delete removes both. The base's `api-token` holds the
// credential of the Dependent currently chosen.
//
// Only a successful redeem is saved. Nothing forgets a pairing but `forget`:
// signing out elsewhere, an expired answer or an error does not.

const PAIRINGS_KEY = "pairings";

let memory: string | null = null;

async function readRaw(): Promise<string | null> {
  try {
    const stored = await SecureStore.getItemAsync(PAIRINGS_KEY);
    if (stored) return stored;
  } catch {
    // Fall through to the value in memory for this run.
  }
  return memory;
}

async function writeRaw(text: string): Promise<void> {
  memory = text;
  try {
    await SecureStore.setItemAsync(PAIRINGS_KEY, text);
  } catch {
    // Keep the value in memory for this run.
  }
}

async function deleteRaw(): Promise<void> {
  memory = null;
  try {
    await SecureStore.deleteItemAsync(PAIRINGS_KEY);
  } catch {
    // The store may still hold it; this run will no longer answer it.
  }
}

async function write(pairings: Pairing[]): Promise<void> {
  if (pairings.length === 0) await deleteRaw();
  else await writeRaw(JSON.stringify(pairings));
}

// Every held pairing. An entry that does not parse is deleted, not repaired,
// and the rest are returned.
export async function listPairings(): Promise<Pairing[]> {
  const raw = await readRaw();
  if (!raw) return [];

  let entries: unknown;
  try {
    entries = JSON.parse(raw);
  } catch {
    await deleteRaw();
    return [];
  }
  if (!Array.isArray(entries)) {
    await deleteRaw();
    return [];
  }

  const pairings = entries.map(asPairing).filter((entry): entry is Pairing => entry !== null);
  if (pairings.length !== entries.length) await write(pairings);
  return pairings;
}

// Saves a pairing: appended, or, for a Dependent already held, replaced.
export async function savePairing(pairing: Pairing): Promise<void> {
  const pairings = await listPairings();
  const rest = pairings.filter((held) => held.dependent_id !== pairing.dependent_id);
  await write([...rest, pairing]);
}

// Makes a held Dependent the chosen one: its credential becomes the base's
// token, so the base's first screen and client act for it.
export async function choose(dependentId: Pairing["dependent_id"]): Promise<boolean> {
  const pairing = (await listPairings()).find((held) => held.dependent_id === dependentId);
  if (!pairing) return false;
  await saveToken(pairing.credential);
  return true;
}

// Forgets one Dependent on this device only; if it was the chosen one, the
// base's token is cleared too. There is no call to the server.
export async function forget(dependentId: Pairing["dependent_id"]): Promise<void> {
  const pairings = await listPairings();
  const leaving = pairings.find((held) => held.dependent_id === dependentId);
  if (!leaving) return;

  await write(pairings.filter((held) => held !== leaving));
  if ((await getToken()) === leaving.credential) await clearToken();
}
