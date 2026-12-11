Token sign-in on the phone: the sign-in screen and the signed-in views, laid on the bare mobile-app base.

# Mobile sign-in

## What it is

Token sign-in for the phone, laid on the `mobile-app` base and built on `api-sign-in`. It gives the phone app what the bare base does not hold: the sign-in screen, the sign-in and sign-out calls, who-is-signed-in, the home screen's signed-in view with 401 handling, and the settings screen's Sign out button.

- Sign in (`app/sign-in.tsx`): email address and password. A right password gets a token from the API, which goes into the device's secure store; a wrong one shows the API's own message and stores nothing.
- Home (`app/index.tsx`), the first screen: with no token stored it sends the person to sign in; with one it shows who is signed in, asked of the API with the token, and a link to Settings. A token the API refuses with a 401 is forgotten and the person goes back to sign in.
- Settings (`app/settings.tsx`): who is signed in, which server the app talks to, and a Sign out button. Signing out asks the API to revoke the token, then forgets it on the phone, even when the API cannot be reached.

The phone keeps one thing: the token, in the secure store under the key `api-token`, through the base's `src/session.ts`. Not the password, not the person's details.

This feature holds exactly what the bare base loses. It replaces the base's `app/index.tsx` and `app/settings.tsx`, and adds `app/sign-in.tsx` and `src/sign-in.ts`. The base's other files stay, but for `__tests__/home-screen.test.js`, which it replaces with its own test of the signed-in first screen. The API calls are made over the base's `postJson` and its token argument.

Its own word for the home screen before the API answers: "Not signed in".

## How to run it

No app store is involved. The app opens through a local preview, in the simulator or on the person's own phone.

1. Start the API. In an app built from `api-service` with `api-sign-in` laid on it, run `bin/setup` (it makes the development test login, `person@example.com` with the password `test-login`), then `bin/dev`. `bin/dev` listens on every address of the computer, at port 3000, so a phone on the same network can reach it.
2. In the app's folder run `npm ci`, then `npx expo start` (`npm start` is the same). Expo prints a QR code and a menu.
3. In the simulator: press `i` for the iOS Simulator (needs Xcode on a Mac) or `a` for an Android emulator (needs Android Studio and a virtual device). The app opens in it.
4. On the person's phone: install Expo Go, Expo's ready-made preview app, once. With the phone on the same Wi-Fi as the computer, scan the QR code: with the camera on an iPhone, or from inside Expo Go on Android. The app opens in Expo Go from the computer; nothing is built or published.
5. Sign in with the test login.

Where the API is: when `EXPO_PUBLIC_API_URL` is set, in the shell that starts Expo, it names the API whole, for instance `EXPO_PUBLIC_API_URL=http://192.168.1.20:3000 npx expo start`. When it is not set, the app takes the API to run on the computer that serves the app to the phone, at port 3000. An Android emulator reaches the computer at `10.0.2.2` and may need the variable. The calls go over plain http on the local network; an API on a server needs https.

## The files

- `app/sign-in.tsx`: the sign-in screen.
- `src/sign-in.ts`: the sign-in, sign-out and who-is-signed-in calls.
- `app/index.tsx`: the base's home screen, replaced with the signed-in view and 401 handling.
- `app/settings.tsx`: the base's settings screen, replaced with the Sign out button and the signed-in person.
- `__tests__/home-screen.test.js`: the base's test of the first screen, replaced with this feature's test of the signed-in first screen.

The base's other files stay as they are.

## Generic names

- `email_address`, `device_name`, `/api/v1` and `Authorization: Bearer <token>`: the API's own names, from `api-service` and `api-sign-in`. A spec that renames them there renames them in `src/sign-in.ts` and in the screens that use them.
- `person@example.com` and `test-login`: the test login's email address and password, from `api-sign-in`'s `db/seeds.rb` and its README.
- The sign-in, home and settings screens' words are the project's own.

## What to wire

What this feature changes in the base, and where:

- `app/index.tsx`: replaced whole with the signed-in home screen. It reads the session from the base's `src/session.ts`, asks the API for the person through `src/sign-in.ts`, forgets a refused token, and sends the person to sign in when there is no token.
- `app/settings.tsx`: replaced whole with the signed-in settings screen. It shows who is signed in and the server, and its Sign out button revokes the token through the API and then clears it on the phone.
- `app/sign-in.tsx`: added; expo-router makes its `/sign-in` route.
- `src/sign-in.ts`: added; the API calls use the base's `postJson` and its token argument. The base's `src/api.ts` keeps no sign-in calls.
- `__tests__/home-screen.test.js`: replaced whole with this feature's test of the signed-in first screen, because the base's test of the bare first screen would fail on it.

The base's `src/session.ts`, `src/api.ts` and other files are not changed.

## The tests

The tests are the reviewer's, written under this feature's test folder and run by Jest with Expo's own `jest-expo` preset. They prove:

- With no token stored, the first screen sends the person to `/sign-in`.
- With a token stored, it shows "Home" and "Signed in as <email>".
- A token the API refuses with 401 is forgotten and the person is sent to sign in.

The home-screen smoke test this feature carries is the reviewer's copy of the base's smoke test shape, against the signed-in home screen.

## Checks it meets

`none`: the Map this Recipe was built under lists no checks. What the tests model: the sign-in screen with no token and the home screen with "Signed in as" with one, which is the spec's own done example for this feature.
