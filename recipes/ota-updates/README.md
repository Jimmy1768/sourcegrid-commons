Updates that reach installed phones without a store review: check on foreground, download, apply when the app says.

# Over-the-air updates

## What it is

Updates sent to phones that already have the app, laid on the bare `mobile-app` base, with expo-updates. When the JavaScript of the app is fixed, a published update reaches installed phones without a store review; a change to native code still needs a new store build. The app checks for an update when it comes to the foreground, at most once in ten minutes, downloads one when it is waiting, and says it is ready. It never restarts on its own: applying the update is the app's choice.

What it gives:

- `checkForUpdate()`, in `src/updates.ts`: `disabled` when updates are off (`Updates.isEnabled` is false: development, Expo Go, or a build without them), asking nothing; otherwise it asks Expo's service, downloads a newer update when there is one, and answers `ready`, `none`, or `error` when the check or the download fails.
- `applyUpdate()`: restarts the app on the downloaded update, through `Updates.reloadAsync`. Call it only after `ready`, at a moment the person will not lose work.
- `useUpdateCheck()`, in `src/useUpdateCheck.ts`: checks when the screen opens and each time the app comes to the foreground, at most once in ten minutes, and exposes `ready`.

Nothing works until the placeholder address is replaced. `app.json` names `https://u.expo.dev/your-project-id`; the project replaces `your-project-id` with its own Expo project's id, and until it does, a build asks an address that answers no update.

Publishing an update is the person's own step, with Expo's service: an Expo account and `eas update`. This Recipe and the Workshop never run it. The facts of store builds and releases are the registry's `store-release` row's.

## The files

Added:

- `src/updates.ts`: `checkForUpdate`, `applyUpdate` and the four answers.
- `src/useUpdateCheck.ts`: the hook and its ten-minute window.
- `__tests__/updates.test.ts` and `__tests__/use-update-check.test.ts`: the reviewer's; see *The tests*.

Changed, whole, each described under *What to wire*:

- `package.json`: the base's, with `expo-updates` added to its dependencies.
- `package-lock.json`: the base's lock, with `expo-updates` and the packages it needs added.
- `app.json`: the base's, with `runtimeVersion` and `updates` added.

Left as the base has it: `.gitignore`, the same file, carried because a Recipe that carries a `package.json` carries its `.gitignore`.

## Generic names

- `your-project-id`: the placeholder for the project's Expo project id, in `app.json`.
- `disabled`, `none`, `ready`, `error`: the four answers of a check.

## What to wire

Each file beneath that this feature changes, and what the change does:

- `package.json`: the base's, with `expo-updates` at `~29.0.20`, the version Expo SDK 54 asks for (`npx expo install` chose it). No other dependency moves.
- `package-lock.json`: the base's lock, with `expo-updates` and the ten packages it needs added; no version already in the lock moves.
- `app.json`: the base's, with `"runtimeVersion": { "policy": "appVersion" }`, so an update reaches only builds of the same app version, and `"updates": { "url": "https://u.expo.dev/your-project-id", "fallbackToCacheTimeout": 0 }`, so the app opens at once on what it has and never waits for the network.

What a project connects, and where:

- `app.json`: the project's own Expo project id in place of `your-project-id`.
- The root layout, `app/_layout.tsx`, or a settings screen: `useUpdateCheck()`, and when it is `ready`, a button or notice that calls `applyUpdate()`.
- Publishing: `eas update`, run by the person with their Expo account. The app's `version` is the runtime version, so a new store build with a new version takes only updates published for it.

## The tests

The tests are the reviewer's, under `__tests__/`, with expo-updates mocked. They prove:

- With updates off, the check is `disabled` and asks nothing.
- No newer update is `none`, and nothing is downloaded.
- A newer update is downloaded and `ready`, and the app is not restarted.
- A failed check or download is `error`.
- `applyUpdate` restarts the app on the update.
- The hook checks once in the ten-minute window, again after it, and says `ready`, with no restart.

## Checks it meets

`none`: the Map this Recipe was built under lists no checks. What the tests model: when the app asks, and that it never restarts on its own.

## Not in this version

- Publishing an update: `eas update`, the person's own step with their Expo account.
- Store builds and releases: the registry's `store-release` row.
- Choosing a channel or branch for testers.
- Rolling an update back.
