import Constants from "expo-constants";
import * as Notifications from "expo-notifications";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

import { ApiError, postJson, request } from "../api";

// Registering this phone for push with the API (the push-server feature):
//
//   POST   /api/v1/push_tokens       { token, platform, device_name },
//                                    with the person's credential; answers
//                                    { id, platform, device_name }
//   DELETE /api/v1/push_tokens/:id   on sign-out
//
// The push address comes from Expo's service, for the project named by
// expo.extra.eas.projectId in app.json. The id the API answers is kept in the
// secure store under "push-token-id", so sign-out can remove it. A call that
// fails in any way is `invalid` and keeps nothing, as device-pairing's redeem
// does. Nothing here sends a notification: the server does.

export const PUSH_TOKENS_PATH = "/push_tokens";
export const PUSH_TOKEN_ID_KEY = "push-token-id";
export const ANDROID_CHANNEL_ID = "default";

export type Registered = { result: "success"; id: number } | { result: "denied" } | { result: "invalid" };

export class NoProjectIdError extends Error {
  constructor() {
    super("no projectId: set expo.extra.eas.projectId in app.json; `eas init` writes it");
    this.name = "NoProjectIdError";
  }
}

// The Expo project the push address is for. Throws NoProjectIdError when the
// app config names none, before anything is asked of the phone or the API.
export function pushProjectId(): string {
  const extra = Constants.expoConfig?.extra as { eas?: { projectId?: string } } | undefined;
  const id = extra?.eas?.projectId;
  if (!id) throw new NoProjectIdError();
  return id;
}

export async function registerForPush(credential: string): Promise<Registered> {
  const projectId = pushProjectId();
  if (Platform.OS !== "android" && Platform.OS !== "ios") return { result: "invalid" };

  const permission = await Notifications.getPermissionsAsync();
  if (!permission.granted) return { result: "denied" };

  try {
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync(ANDROID_CHANNEL_ID, {
        name: "Notifications",
        importance: Notifications.AndroidImportance.DEFAULT,
      });
    }
    const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });
    const answer = await postJson(
      PUSH_TOKENS_PATH,
      { token, platform: Platform.OS, device_name: Constants.deviceName ?? "" },
      credential
    );
    const id = (answer as { id?: unknown } | null)?.id;
    if (typeof id !== "number") return { result: "invalid" };

    await SecureStore.setItemAsync(PUSH_TOKEN_ID_KEY, String(id));
    return { result: "success", id };
  } catch {
    return { result: "invalid" };
  }
}

// Removes this phone's push address from the API and forgets its id. An id
// the API no longer holds (404) is forgotten too. Any other failure keeps the
// id, so a later sign-out can try again, and is `invalid`.
export async function unregisterPush(credential: string): Promise<"success" | "invalid"> {
  const id = await SecureStore.getItemAsync(PUSH_TOKEN_ID_KEY);
  if (!id) return "success";

  try {
    await request("DELETE", `${PUSH_TOKENS_PATH}/${encodeURIComponent(id)}`, { token: credential });
  } catch (error) {
    if (!(error instanceof ApiError && error.status === 404)) return "invalid";
  }
  await SecureStore.deleteItemAsync(PUSH_TOKEN_ID_KEY);
  return "success";
}
