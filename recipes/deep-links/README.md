Links into the app: read a link into the screen it names, make a link to a screen, and a screen for a link to none.

# Deep links

## What it is

Links into the phone app, laid on the bare `mobile-app` base. The base already has a scheme, `mobileapp`, in its `app.json`, and expo-router already opens the screen a link names: `mobileapp://settings` opens the settings screen. This feature is for the app's own code, and for a link that names no screen.

What it gives:

- `parseLink(url)`, in `src/links.ts`: reads a link into the screen it names, as a route path for the router (`/` is the first screen), and its parameters: `mobileapp://dependents/3?tab=devices` is `{ path: "/dependents/3", params: { tab: "devices" } }`. It answers `null` for a link that is not the app's own: a scheme other than the app config's `scheme` (and, in Expo Go during development, Expo Go's own `exp`), an `http` link, or an `https` link from a domain the app config does not name for universal links. It also answers `null` for any link whose path names a parent folder, `..`, written plain or encoded.
- `buildLink(path, params)`: makes a link to one of the app's own screens, with parameters, in the form the running app answers to, through expo-linking: `mobileapp://settings` in a build, Expo Go's address during development. A path that names a parent folder is refused with an error.
- `app/+not-found.tsx`: the screen expo-router shows when a link names no screen: one sentence and one button, "Go to the first screen", which goes to `/`.

To try a link in the iOS simulator, with the app running in a development build: `npx uri-scheme open mobileapp://settings --ios`. npx fetches the uri-scheme tool the first time it runs.

## The files

Added:

- `src/links.ts`: `parseLink`, `buildLink`, and the schemes and domains the app answers to, read from the app config.
- `app/+not-found.tsx`: the screen for a link that names no screen.
- `__tests__/links.test.ts` and `__tests__/not-found-screen.test.tsx`: the reviewer's; see *The tests*.

The rest of `code/` is the base's and stays as it is: this feature lays no `app.json` and no `package.json`. expo-linking, which `src/links.ts` reads, is already in the base's `package.json`.

## Generic names

- `mobileapp`: the base's scheme, from its `app.json`. The project's app has its own, and every link follows it.
- `example.com`: the placeholder for the project's own domain, in the universal-link steps below and in the tests.
- `parseLink`, `buildLink`: the two calls the app's code makes.
- `/dependents/3`, `settings`: example screens in the tests and this README.

## What to wire

This feature changes no file beneath it. What a project connects, and where:

- Reading: where the app is handed a link of its own (a notification's data, a link shared in a message), call `parseLink` and, when it answers, `router.push({ pathname, params })` with its path and params. A link that opens the app is routed by expo-router itself.
- Making: where the app shares a link to a screen, call `buildLink`.
- Universal links, by hand. They need the project's own domain, so this Recipe never edits `app.json`. In plain steps, with `example.com` replaced by the domain:
  1. In `app.json`, under `expo.ios`, add `"associatedDomains": ["applinks:example.com"]`, and set `ios.bundleIdentifier`.
  2. In `app.json`, under `expo.android`, add `"intentFilters": [{ "action": "VIEW", "autoVerify": true, "data": [{ "scheme": "https", "host": "example.com" }], "category": ["BROWSABLE", "DEFAULT"] }]`, and set `android.package`.
  3. Serve `https://example.com/.well-known/apple-app-site-association` for iOS: JSON with no file extension, naming the app as `<Team ID>.<bundle identifier>` and the paths it opens.
  4. Serve `https://example.com/.well-known/assetlinks.json` for Android: naming the app's package and the SHA-256 fingerprint of its signing certificate.
  5. Make a new build. Universal links are read when the app is installed, not in Expo Go.
  `parseLink` reads the domain from `app.json` once steps 1 and 2 are done, so it needs no change.

## The tests

The tests are the reviewer's, under `__tests__/`, with the app config mocked as a build reads it. They prove:

- `buildLink` and `parseLink` round-trip a path with params.
- A link with no path names the first screen.
- A universal link from the app's own domain is read.
- A foreign scheme is refused, and so are `http` and, outside Expo Go, Expo Go's scheme.
- A foreign host is refused, and so is a host that only begins with the app's domain.
- A path that names a parent folder is refused, plain or encoded, and `buildLink` refuses one.
- Text that is not a link is refused.
- In Expo Go, a link to the development server's address is read.
- The not-found screen shows its button, and the button goes to the first screen.

## Checks it meets

`none`: the Map this Recipe was built under lists no checks. What the tests model: what a link into the app may name, and what it may not.

## Not in this version

- The universal-link lines in `app.json` and the two files a domain serves: the project's, by hand, as above.
- Links that open the app after it is installed from a store (deferred deep links).
- Sign-in before a linked screen: a screen that needs a credential checks for one itself, as the base's screens do.
