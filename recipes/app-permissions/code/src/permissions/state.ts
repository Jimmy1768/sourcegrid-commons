// The four states of a runtime permission, from any Expo permission answer
// (the camera's, the photo library's, location's, notifications'). Each has
// `granted`, `status` and `canAskAgain`.
//
//   loading  there is no answer yet
//   ready    it is granted
//   denied   it is not granted, and the system can ask again
//   blocked  it is not granted, and the system will not ask again; only the
//            phone's settings can grant it now

export type PermissionState = "loading" | "ready" | "denied" | "blocked";

export type PermissionAnswer = {
  granted: boolean;
  status: string;
  canAskAgain: boolean;
};

export function permissionState(answer: PermissionAnswer | null | undefined): PermissionState {
  if (!answer) return "loading";
  if (answer.granted) return "ready";
  return answer.canAskAgain ? "denied" : "blocked";
}
