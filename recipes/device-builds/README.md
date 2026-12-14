Builds of the app for phones, made by the person with Expo's build service: three profiles and the app's identifiers.

# Device builds

## What it is

The files Expo's build service reads to make the app for phones, laid on the bare `mobile-app` base.
It carries `eas.json` with three build profiles, the app's store identifiers as placeholders, `app.config.js`, and `expo-dev-client` in the app's dependencies.
No Recipe runs a build, and neither does the Workshop.
Every account (Expo, Apple, Google) and every build is the person's own step: `eas build`, run by the person with their own accounts.

Its limit: it serves an app whose spec names device-builds when the app is first made.
An app that already has its own lock cannot gain `expo-dev-client` through a build, because a build installs from the lock in the work and writes none.
That gap is the kernel's, not the commons'.

The three profiles, in `eas.json`:

- `development`: a development client (`expo-dev-client`), installed internally, an APK on Android; `BUILD_MODE=development`.
- `testflight`: a store build, Release on iOS; `BUILD_MODE=testflight`.
- `production`: a store build, Release on iOS; `BUILD_MODE=production`.

`app.config.js` reads `app.json` and gives each build its config:

- For `development`, both identifiers gain `.dev` and the name gains ` (dev)`, so a development build installs beside the store build.
- For `testflight` and `production`, the config is `app.json`'s, and the build stops while either identifier is still the placeholder.
- For any other `BUILD_MODE`, or none, the config is `app.json`'s, unchanged, and it never stops.

The guard: a `testflight` or `production` build throws while `ios.bundleIdentifier` or `android.package` is still `com.example.mobileapp`.
Its message says the identifier must be the person's own, because an identifier is permanent once a store has it.
A development build never throws.

The facts of store consoles and review are the registry's `store-release` row's.

## The files

Added:

- `eas.json`: the three build profiles, and `cli.appVersionSource` set to `local`, so the app's version is read from `app.json`.
- `app.config.js`: the development form and the guard.
- `__tests__/eas-config.test.js` and `__tests__/app-config.test.js`: the reviewer's; see *The tests*.

Changed, whole, each described under *What to wire*:

- `package.json`: the base's, with `expo-dev-client` added to its dependencies.
- `package-lock.json`: the base's lock, with `expo-dev-client` and the packages it needs added.
- `app.json`: the base's, with `ios.bundleIdentifier` and `android.package` added.

Left as the base has it: `.gitignore`, the same file, carried because a Recipe that carries a `package.json` carries its `.gitignore`.

## Identifiers the person supplies

- `app.json`, `expo.ios.bundleIdentifier`: the iOS bundle identifier, the placeholder `com.example.mobileapp`.
- `app.json`, `expo.android.package`: the Android package name, the placeholder `com.example.mobileapp`.

The person replaces each with their own reverse-domain name, such as `com.theircompany.theirapp`, before the first store build.
Until they do, a `testflight` or `production` build stops; a `development` build still runs.

## Generic names

- `com.example.mobileapp`: the placeholder for both identifiers, in `app.json`.
- `development`, `testflight`, `production`: the three build profiles, and the values of `BUILD_MODE`.

## What to wire

Each file beneath that this feature changes, and what the change does:

- `package.json`: the base's, with `expo-dev-client` at `~6.0.21`, the version Expo SDK 54 names in `expo/bundledNativeModules.json`. No other dependency moves.
- `package-lock.json`: the base's lock, with `expo-dev-client` and the nine packages it needs added; no version already in the lock moves.
- `app.json`: the base's, with `"bundleIdentifier": "com.example.mobileapp"` under `ios` and `"package": "com.example.mobileapp"` under `android`.

What a project connects, and where:

- `app.json`: the person's own identifiers in place of `com.example.mobileapp`.
- Building: `eas build --profile development`, `--profile testflight` or `--profile production`, run by the person with their Expo account; a store build also needs their Apple or Google account.

## The tests

The tests are the reviewer's, under `__tests__/`. They prove:

- `eas.json` parses and has exactly the three profiles, each with the properties above.
- `eas.json` has no `submit` block, no `channel`, no `node` pin and no `cli.version`.
- With `BUILD_MODE` unset or any other value, `app.config.js` returns `app.json`'s config unchanged.
- With `BUILD_MODE=development`, both identifiers end in `.dev` and the name in ` (dev)`.
- With `testflight` or `production`, it throws while either identifier is the placeholder, naming which one.
- With `testflight` or `production` and both identifiers the person's own, it returns the config unchanged.

## Checks it meets

`none`: the Map this Recipe was built under lists no checks. What the tests model: which build gets which config, and that no store build leaves with a placeholder.

## Not in this version

- Running a build: `eas build`, the person's own step with their accounts.
- A `submit` block and an App Store app id: the person's own, set when they first submit.
- API origins and other values a build passes the app: each the person's own, added to a profile's `env`.
- A `node` pin and `cli.version`: they move with Expo's service; the person adds `"node"` to a profile or `"version"` under `cli` when they want one.
- Channels: a channel means something only where expo-updates is installed, so a channel is set by ota-updates' own steps.
- Store consoles, listings and review: the registry's `store-release` row.
