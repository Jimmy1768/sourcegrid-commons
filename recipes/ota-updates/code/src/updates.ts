import * as Updates from "expo-updates";

// Updates published with Expo's service, reaching phones that already have the
// app, with no store review. checkForUpdate asks the service whether one is
// waiting for this build's runtime version and, when one is, downloads it.
// It never restarts the app: applyUpdate does, and when is the app's choice.
//
//   disabled  updates are off: development, Expo Go, or a build without them;
//             nothing is asked
//   none      there is no newer update
//   ready     one is downloaded, and applyUpdate runs it
//   error     the service could not be asked, or the download failed

export type UpdateStatus = "disabled" | "none" | "ready" | "error";

export async function checkForUpdate(): Promise<UpdateStatus> {
  if (!Updates.isEnabled) return "disabled";
  try {
    const check = await Updates.checkForUpdateAsync();
    if (!check.isAvailable) return "none";
    await Updates.fetchUpdateAsync();
    return "ready";
  } catch {
    return "error";
  }
}

// Restarts the app on the downloaded update. Call it only after "ready", at a
// moment the person will not lose work: a button, or the next launch.
export async function applyUpdate(): Promise<void> {
  await Updates.reloadAsync();
}
