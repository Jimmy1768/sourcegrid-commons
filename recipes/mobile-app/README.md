An Expo phone app: router navigation, a credential holder, a JSON client, a first screen, a settings screen, one test.

# Mobile app

## What it is

The base for a phone app built with Expo (SDK 54, React Native, TypeScript, expo-router). It is the bare starting point: it holds one credential on the device, talks JSON to an API, and shows a first screen and a settings screen. It has no sign-in screen and no sign-in calls; those are features laid on it (the sign-in one is `mobile-sign-in`).

The phone keeps one thing: the credential, in the secure store (Keychain on iOS, Keystore on Android), under the key `api-token`.

`src/api.ts` is the small API client: status, a JSON POST and a paged list, each a function that takes the token it needs. Every error the API answers has one shape, and the client throws it as one `ApiError` with the HTTP status and the code; a status of 0 means the API could not be reached. `src/session.ts` reads, saves and clears the credential and gives screens a `useSession` hook. If the secure store throws on read or write, the holder keeps the credential in memory for that run and answers it from memory; a delete removes both. A read that finds nothing in the store answers what memory holds, or null. A screen reads the session when it opens, so saving and clearing need no shared state.

The base's first screen, with no credential stored, says "No credential on this device" and a line saying a layer puts one there; with a credential it says "A credential is held on this device" and links to Settings. The settings screen shows which server the app talks to, and a "Forget this device" button that clears the credential and goes to the first screen. Neither screen makes a call to the API.

The secure-holder fallback was taken from shengfukung-wenfu/mobile (app/lib/auth/storage.js, lines 1 to 24).

### How to run it

No app store is involved. The app opens through a local preview, in the simulator or on the person's own phone.

1. Start the API. In an app built from `api-service`, run `bin/setup` and `bin/dev`. `bin/dev` listens on every address of the computer, at port 3000, so a phone on the same network can reach it. This bare app itself makes no sign-in calls; a layer like `mobile-sign-in` adds them against `api-service` with `api-sign-in` laid on it.
2. In this app's folder run `npm ci`, then `npx expo start` (`npm start` is the same). Expo prints a QR code and a menu.
3. In the simulator: press `i` for the iOS Simulator (needs Xcode on a Mac) or `a` for an Android emulator (needs Android Studio and a virtual device). The app opens in it.
4. On the person's phone: install Expo Go, Expo's ready-made preview app, once. With the phone on the same Wi-Fi as the computer, scan the QR code: with the camera on an iPhone, or from inside Expo Go on Android. The app opens in Expo Go from the computer; nothing is built or published.

Where the API is: when `EXPO_PUBLIC_API_URL` is set, in the shell that starts Expo, it names the API whole, for instance `EXPO_PUBLIC_API_URL=http://192.168.1.20:3000 npx expo start`. When it is not set, the app takes the API to run on the computer that serves the app to the phone, at port 3000. An Android emulator reaches the computer at `10.0.2.2` and may need the variable. The calls go over plain http on the local network; an API on a server needs https.

`package-lock.json` is carried, and `npm ci` installs exactly what it pins; where nothing can be fetched, `npm ci --offline` installs it from the local cache. The version ranges in `package.json` are Expo SDK 54's; `npx expo install --check` confirms them. `package.json` also holds `expo-camera` and `@react-native-async-storage/async-storage`, at the versions `npx expo install` picks for SDK 54, for features that use them; the base itself uses neither, and the camera's `app.json` plugin and permission text come with the app-permissions feature.

Left out, each its own feature or a later version: push notifications, deep links, camera, offline sync, store builds and updates, sign-up, password reset on the phone, sign-in through outside providers, and deployment. Sign-in itself is the `mobile-sign-in` feature.

## The files

- `package.json`: the app's scripts (`start`, `android`, `ios`, `test`, `lint`), Expo SDK 54 with `expo-router`, `expo-secure-store`, `expo-constants`, `expo-linking`, `expo-status-bar`, `react-native-screens` and `react-native-safe-area-context`, and `expo-camera` and `@react-native-async-storage/async-storage` for features that use them; for development and test `jest` with the `jest-expo` preset (set in its `jest` field), `@testing-library/react-native`, `react-test-renderer`, `eslint` with `eslint-config-expo`, and `typescript`. `main` is `expo-router/entry`.
- `package-lock.json`: pins every package `package.json` names; `npm ci` installs exactly what it holds.
- `app.json`: the app's name, slug and URL scheme, its icon, Android adaptive icon and splash from `assets/`, the `expo-router` and `expo-secure-store` plugins, typed routes. It holds no server address and asks for no camera, push or other phone permission.
- `tsconfig.json`: extends Expo's base, strict.
- `babel.config.js`: Expo's own Babel preset. Metro finds it on its own, but Jest's transform only reads this file, so without it the tests cannot read the app's JSX and TypeScript.
- `eslint.config.js`: Expo's own flat lint config, which `npx expo lint` runs, with Jest's names known to the tests.
- `jest.setup.js`: the fakes for modules `jest-expo` cannot load in Node, which Jest loads before every test (`package.json`'s `jest.setupFiles`); see *The tests*.
- `.gitignore`: Expo's own. What it excludes (`node_modules/`, `.expo/`, local env files) is never part of this Recipe.
- `app/`: `_layout.tsx`, the stack and the status bar; `index.tsx`, the home screen; `settings.tsx`.
- `src/`: `api.ts`, the API client and `ApiError`; `session.ts`, the credential in the secure store and `useSession`.
- `assets/`: `icon.png` and `adaptive-icon.png`, placeholders from SourceGrid's own mark; see *Assets the person supplies*.
- `__tests__/`: the reviewer's; see *The tests*.

### Assets the person supplies

Each is a placeholder from SourceGrid's own mark, replaced by overwriting the same file name at the same size.

- `assets/icon.png`: the app icon, a PNG 1024 by 1024 with no alpha channel, which the app stores require.
- `assets/adaptive-icon.png`: Android's adaptive icon foreground, a PNG 1024 by 1024 with transparency, the mark inside the centre two-thirds; Android may crop the outer third and fills behind it with `#031222`.
- `assets/icon.png`, again: the splash image, which `app.json`'s `splash` shows whole on `#031222`.

The mark is SourceGrid's own, and is replaced before an app is submitted to a store.

The splash is set by the top-level `splash` key, which Expo SDK 54's own prebuild reads when `expo-splash-screen` is not installed; found by reading its code, not shown by running a prebuild.

## Generic names

- `mobile-app` and `Mobile app`: the app's name in `package.json` and `app.json` (`name` and `slug`), and the spec's name for the app. `mobileapp` is its URL scheme.
- `api-token`, the secure store key in `src/session.ts`: the name the credential is kept under on the phone.
- `EXPO_PUBLIC_API_URL`: the environment variable that names the API's address.
- `/api/v1`, `email_address`, `device_name` and `Authorization: Bearer <token>`: the API's own names, from `api-service` and `api-sign-in`. A spec that renames them there renames them in `src/api.ts` and in the layer that uses them.
- The home and settings screens' words: the project's own.

## What to wire

What a project connects to this base, and where:

- The API's address: `EXPO_PUBLIC_API_URL`, set in the shell that starts Expo, names the API whole. The client in `src/api.ts` is where every call to it is made, so a project that fixes the address, or renames the API's paths, changes it there and nowhere else. A server needs https.
- The credential store: `src/session.ts` keeps the credential in the device's secure store under the key `api-token`, and gives screens `useSession`. A layer that obtains a credential on its own (for example `device-pairing`) saves it through `saveToken(token)`; a layer that signs in (`mobile-sign-in`) does the same with the token the API answers. A project that renames the key changes it in that one file.
- The Rails side: when a layer adds sign-in, the API is an app built from `api-service` with `api-sign-in` laid on it, run with `bin/setup` and `bin/dev`. Without both, the sign-in call has nothing to answer it.
- The app's own names: the name, slug and URL scheme in `app.json` and the name in `package.json` are the project's own.
- The screens: the words on the home and settings screens are the project's own. A new screen is a new file in `app/`, and expo-router makes its route.
- Feature files: `mobile-sign-in` replaces `app/index.tsx` and `app/settings.tsx` and adds `app/sign-in.tsx` and `src/sign-in.ts`; its README names them. The base's other files stay.

## The tests

The tests are the reviewer's, written under `__tests__/` and run by Jest with Expo's own `jest-expo` preset. They prove:

- With no credential stored, the app's first screen says no credential is on this device.
- With a credential stored, the first screen says a credential is held on this device.
- `Forget this device` clears the credential and goes to the first screen.
- `expo/fetch`'s `fetch` is faked: it rejects and reaches no network; a test file's own `jest.mock` replaces the fake (`setup-fakes.test.js`, `setup-fakes-own-mock.test.js`).

The shared setup, `jest.setup.js`, holds the fakes for modules `jest-expo` cannot load in Node.
Today it fakes one: `expo/fetch`, which exports `fetch` alone under test, and that `fetch` rejects.
A test that needs an answer from such a module mocks it itself, in its own file.
A feature that adds a module `jest-expo` cannot load adds its fake to `jest.setup.js`.
It names that fake under `adds: fakes` in its `conventions.yml`.
Writing that fake is the reviewer's work, as the tests are.

The house check runs this Recipe through four steps in its assembled folder: `npm ci`, `npx jest --ci`, `npx expo lint` and `npx audit-ci@7.1.0`, which is skipped under `--offline`. `npm ci` installs from the `package-lock.json` this Recipe carries; with `--offline`, from the local cache only. Its record of the run says the Node version and the Expo SDK it tested against.

## Checks it meets

`none`: the Map this Recipe was built under lists no checks. What the tests model: the credential holder's fallback, the first screen's two states, and the settings screen's Forget this device.