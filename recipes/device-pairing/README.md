The phone half of device pairing: scan a one-time code, redeem it for a credential, keep the Dependents held.

# Device pairing (the phone half)

## What it is

A feature for the phone app, laid on the mobile-app base with app-permissions beneath it. A signed-in User's console shows a one-time QR code for one of their Dependents; this Recipe is the phone's side of that. The phone scans the code, redeems it with the API for a credential of the device's own, and keeps it. A device may hold several Dependents, and the person chooses which one the app acts for.

The code is plain text: exactly 32 hexadecimal characters, good once and for ten minutes. It carries no address and no link.

- Reading the code. The scanned text is trimmed and accepted only when it is exactly 32 hexadecimal characters, in either case. Anything else is refused as `invalid` with no call to the server: a URL, a longer or shorter string, or text with other characters. Whether a well-formed code is good, only the server says.
- Redeeming it. The phone calls `POST /api/v1/device_links` with `{ code, device_name, platform }` and no sign-in, at the base's configured address. Only a 200 whose body is `{ credential, dependent_id, display_name }` is `success`. A 404 (a used, expired or unknown code), any other status, a server that cannot be reached, a body that does not parse and a body missing a field are all `invalid`, and nothing is saved.
- Keeping it. The held Dependents are a list under the secure-store key `pairings`. A redeem that succeeds adds its Dependent, or replaces it if the device already holds it. An entry that does not parse is deleted, and the rest are kept. If the secure store throws, the list is kept in memory for this run. Choosing a Dependent makes its credential the base's `api-token`, so the base's first screen and client act for it. Forgetting one removes it from this device only. If it was the chosen one, the base's token is cleared too. Nothing else forgets a pairing: not signing out elsewhere, an expired answer or an error.
- Scanning. One scan locks the session until the server answers, and a second scan while locked is ignored. The session ends `success` or `invalid`. Scanning again, or closing the screen, resets it.
- The screen. `app/pair.tsx` shows the back camera, reading QR codes only, with a cancel button. It sits behind app-permissions' gate, so the permission's states and its ask-once rule are that Recipe's, read from its files, not copied. While the server answers it shows a spinner. A refused code shows a notice and "Scan again". On success the Dependent is saved and chosen, and the app goes to its first screen.

In development, the build is paired to whichever server the base's address rule names: `EXPO_PUBLIC_API_URL`, else the computer serving the app, on port 3000. A development build that points at a plain http server on the local network accepts it, as the base already allows, and a test pairs against an http address. The phone only ever calls the server it was configured for.

The behaviours were taken from shengfukung-wenfu/mobile: camera_surface.js, scanner.js, binding.js and storage.js in its camera screen code, and storage.js in its auth code. The redeem's shape follows the commons' own route, `POST /api/v1/device_links`, not that app's. That app's words, screens, sign-in and endpoints are not taken.

### How to run it

The tests need no server: they answer the redeem with a mock at an http address. To try it on a phone, the server half must be running (see *Not in this version*).

1. In the app's folder run `npm ci`, then `npx expo start`. Expo prints a QR code and a menu.
2. In the simulator, press `i` for the iOS Simulator (needs Xcode on a Mac) or `a` for an Android emulator (needs Android Studio and a virtual device). The simulator has no camera to scan with, so use a phone for the scan itself.
3. On the person's phone, install Expo Go once. With the phone on the same Wi-Fi as the computer, scan Expo's QR code; the app opens in Expo Go. Nothing is built or published.
4. Open `/pair` from a screen of the app and scan the console's pairing code.

## The files

Added, all new; no base file is changed:

- `src/pairing/code.ts`: `readCode`, the code reader.
- `src/pairing/redeem.ts`: `redeem`, through the base's `postJson`, with the answer's type `Pairing` and the constant `DEPENDENT_HEADER`.
- `src/pairing/holder.ts`: the `pairings` list, with `listPairings`, `savePairing`, `choose` and `forget`.
- `src/pairing/scanSession.ts`: `createScanSession`, the scan lock.
- `app/pair.tsx`: the camera screen, over app-permissions' `PermissionGate` and `usePermission`.

The tests are under `code/__tests__/`; see *The tests*.

## Generic names

- `Dependent`, `dependent_id` and `display_name`: the one a device is paired for, as linked-accounts names it. The product's own words for it are not taken.
- `device_name`: the device's name, as api-sign-in names it.
- `POST /api/v1/device_links`: the redeem route.
- `pairings`: the secure-store key of the held list. The base's `api-token` holds the chosen Dependent's credential.
- `DEPENDENT_HEADER`: the request header that names which Dependent a call means. Its value is the project's own.
- `WORDS`: the screen's words, each the project's to replace.

## What to wire

What a project connects to this feature, and where:

- The server: the redeem route `POST /api/v1/device_links`, taking `{ code, device_name, platform }` and answering 200 with `{ credential, dependent_id, display_name }`, or 404 for a code that is used, expired or unknown. That is the server half's, `recipes/device-pairing-server`, laid on api-service with api-sign-in beneath it.
- A way to the screen: a link or button to `/pair` from a screen of the project's own.
- A choice of Dependent: a list from `listPairings`, with `choose` and `forget`, on a screen of the project's own.
- The header: if the project's API serves one device for several Dependents on one credential, send `DEPENDENT_HEADER` with the chosen `dependent_id`, and set its value.
- `app.json`: the `expo-camera` plugin and its camera permission text come with app-permissions, laid beneath this Recipe, whose README says which sentence to replace.

No package is added. The base already holds `expo-camera`, so its `package.json` and `package-lock.json` are laid unchanged.

## The tests

The tests are the reviewer's, written under `__tests__/` and run by Jest with Expo's own `jest-expo` preset. They prove:

- The reader accepts exactly 32 hexadecimal characters, in any case and trimmed. It refuses a URL, 31 and 33 characters, a character that is not hexadecimal, and an empty string.
- The redeem returns `success` for the one expected answer, against an http address, with no sign-in. It refuses a 404, a 500, an unreachable server, a body that does not parse and a missing field.
- A redeem answered 404, 500 or with a body that does not parse leaves nothing saved, and a success saves the pairing.
- The holder saves, lists, replaces and forgets. It deletes an entry that does not parse and keeps the others, and it falls back to memory. Choosing sets the base's token, and forgetting the chosen Dependent clears it.
- The scan session locks after one scan and ignores a second until it is reset. A code that does not read makes no call.
- The screen shows the camera and a cancel button when the camera is allowed, and the permission's notice otherwise.

The house check runs this Recipe on the base with app-permissions beneath it, through `npm ci`, `npx jest --ci`, `npx expo lint` and `npx audit-ci@7.1.0`, which is skipped under `--offline`.

## Checks it meets

`none`: the Map this Recipe was built under lists no checks. What the tests model: the code reader, the redeem's one confirming answer, the held list, the scan lock and the screen's view for each permission state.

## Not in this version, the server half

This is the phone half alone. It does not include the server half, which is in Recipes of its own: `recipes/device-pairing-server` on an API, and `recipes/device-pairing-console`, the console with the QR, on the web app with the same redeem:

- the console's QR and the one-time code;
- the redeem route itself;
- the device list with removal.

Until that lands, the registry row stays `—`.
