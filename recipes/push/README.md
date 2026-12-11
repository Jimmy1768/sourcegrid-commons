The phone half of push: ask permission once, register the phone's push address with the API, show what arrives.

# Push (the phone half)

## What it is

Push notifications for the phone app, laid on the bare `mobile-app` base with `app-permissions` beneath it. The phone asks for the notification permission once, gets its push address from Expo's service, registers it with the API, and shows a notification that arrives while the app is open. The receiving side is the server half, `recipes/push-server`, laid on api-service; it stores the address and sends. This Recipe sends nothing itself.

What it gives:

- `registerForPush(credential)`, in `src/push/register.ts`: with the notification permission granted, on Android it makes the notification channel `default`; it gets the Expo push address for the project named by `expo.extra.eas.projectId` in `app.json`; and it calls `POST /api/v1/push_tokens` with `{ token, platform, device_name }` and the person's credential, through the base's client. It keeps the `id` the API answers in the secure store under `push-token-id`. A permission not granted answers `denied` and makes no call. A failed call in any step answers `invalid` and keeps nothing, as device-pairing's redeem does. With no projectId in the app config it throws `NoProjectIdError`, "no projectId", before it asks the phone or the API anything.
- `unregisterPush(credential)`: calls `DELETE /api/v1/push_tokens/:id` with the kept id and forgets it. An id the API no longer holds (404) is forgotten too; any other failure keeps it, so a later sign-out can try again.
- `showNotificationsWhileOpen()`, in `src/push/handler.ts`: shows a notification that arrives while the app is in front, as a banner and in the list, with its sound. Without it, Expo shows nothing then.
- `usePushRegistration(credential)`, in `src/push/usePushRegistration.ts`: registers once when a person is signed in and the permission is granted. The permission is asked through app-permissions' `usePermission`, so its ask-once rule holds; `useNotificationPermission` gives it the notification permission's answer and request.

A simulator cannot get a push address: Expo's service gives one only to a real phone, running a development build or a store build, so registration is tried on a real phone. The tests mock the phone and the API.

## The files

Added, each under `code/src/push/`:

- `register.ts`: `registerForPush`, `unregisterPush`, `NoProjectIdError`, and the path and key it uses.
- `handler.ts`: `showNotificationsWhileOpen`.
- `usePushRegistration.ts`: the hook that registers once.
- `useNotificationPermission.ts`: the notification permission's answer and request, in the shape `usePermission` takes. expo-notifications has no permission hook of its own, only `getPermissionsAsync` and `requestPermissionsAsync`.

The tests are under `code/__tests__/`: `push-register.test.ts`, `push-handler.test.ts` and `push-registration-hook.test.tsx`, the reviewer's; see *The tests*.

Changed, whole, each described under *What to wire*:

- `package.json`: the base's, with `expo-notifications` added to its dependencies.
- `package-lock.json`: the base's lock, with `expo-notifications` and the packages it needs added.
- `app.json`: app-permissions', with the `expo-notifications` plugin added to its plugins.

Left as the base has it: `.gitignore`, the same file, carried because a Recipe that carries a `package.json` carries its `.gitignore`.

## Generic names

- `push-token-id`: the secure-store key for the id the API answered.
- `default`: the Android notification channel.
- `Notifications`: the channel's name, shown in the phone's settings. The project names its own.
- `credential`: the signed-in person's token, from the base's session.
- `test-project-id`, `ExponentPushToken[test-address]`: the project and push address in the tests.

## What to wire

Each file beneath that this feature changes, and what the change does:

- `package.json`: the base's, with `expo-notifications` at `~0.32.17`, the version Expo SDK 54 asks for (`npx expo install` chose it). No other dependency moves.
- `package-lock.json`: the base's lock, with `expo-notifications` and the eight packages it needs added; no version already in the lock moves.
- `app.json`: app-permissions' file, with `"expo-notifications"` added to its plugins. The camera's plugin and text stay as app-permissions has them.

What a project connects, and where:

- The project: `expo.extra.eas.projectId` in `app.json`, the id of the project's own Expo project. `eas init` writes it. Until it is set, `registerForPush` throws "no projectId".
- The root layout, `app/_layout.tsx`: calls `showNotificationsWhileOpen()` once, and `usePushRegistration(token)` with the signed-in person's credential.
- Sign-out: calls `unregisterPush(credential)` before the credential is cleared.
- The server: `recipes/push-server`, laid on the API, takes the registration and sends.

## The tests

The tests are the reviewer's, under `__tests__/`, with expo-notifications, expo-constants, the secure store and the base client mocked. They prove:

- A denied permission makes no call.
- A granted permission makes one POST with the three fields, and keeps the id.
- On Android, the `default` channel is made before the address is asked for.
- A missing projectId throws the named error and makes no call.
- A failed POST is `invalid` and keeps no id.
- Unregister sends DELETE for the kept id and clears the key, and keeps the id when the server cannot be reached.
- The handler shows a notification that arrives while the app is open.
- Signed in with the permission granted, the hook registers once; signed out, or with the permission denied, it registers nothing.

## Checks it meets

`none`: the Map this Recipe was built under lists no checks. What the tests model: the registration push-server takes, and when the phone may ask for it.

## Not in this version

- Opening a screen from a tapped notification; a project reads `useLastNotificationResponse` and the deep-links feature's `parseLink`.
- Notifications scheduled on the phone itself.
- Sending: the server half's.
