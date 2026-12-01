import { postJson, request, type User } from "./api";

// The sign-in, sign-out and who-is-signed-in calls, laid on the base's small
// client. Every call takes the token it needs as an argument and keeps no
// state; the base's src/session.ts keeps the token.

export async function createSession(
  emailAddress: string,
  password: string,
  deviceName: string
): Promise<{ token: string; user: User }> {
  const body = { email_address: emailAddress, password, device_name: deviceName };
  return (await postJson("/sessions", body)) as { token: string; user: User };
}

// DELETE /api/v1/sessions: sign out. The server revokes the token.
export async function destroySession(token: string): Promise<void> {
  await request("DELETE", "/sessions", { token });
}

// GET /api/v1/me: the person the token belongs to. A revoked or unknown token
// throws an ApiError with status 401.
export async function fetchMe(token: string): Promise<User> {
  const data = (await request("GET", "/me", { token })) as { user: User };
  return data.user;
}
