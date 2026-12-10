A runtime permission prompt with its fallbacks: four states, ask once, retry, and a way to Settings.

# App permissions

## What it is

A feature for the phone app, laid on the mobile-app base: the runtime permission prompt and what the screen shows around it. It takes any Expo permission hook, so one set of files serves the camera, the photo library, location and notifications. The camera is the worked example.

An Expo permission answer has `granted`, `status` and `canAskAgain`. This Recipe reads it as one of four states:

- `loading`: there is no answer yet.
- `ready`: it is granted.
- `denied`: it is not granted, and the system can ask again.
- `blocked`: it is not granted, and the system will not ask again; only the phone's Settings can grant it now.

When the prompt is asked:

- Once, when the screen opens and the status is `undetermined`. It is not asked again on its own.
- After a denial, a retry button asks again. A retry is offered only while the screen is open and the state is `denied`.
- Leaving the screen resets this, so the next time it opens it may ask once.

The screen has one view for each state. While loading it shows a spinner. When denied it shows a message and a retry button. When blocked it shows a message and an "Open settings" button, which opens the phone's Settings for the app, and no retry. When ready it shows the thing itself. Every word on these views is the project's to replace.

The states and the ask-once controller were taken from shengfukung-wenfu/mobile, camera_session.js lines 1 to 21 and camera_surface.js lines 13 to 35, in its camera screen code. That app's words, notice and button components, and its scan lock are not taken.

### How to run it

No app store is involved. The gate opens through a local preview, in the simulator or on the person's own phone. This Recipe adds no screen of its own, so put the gate on a screen of the app to see it. With the camera:

```tsx
import { CameraView, useCameraPermissions } from 'expo-camera';
import { PermissionGate } from '../src/permissions/PermissionGate';
import { usePermission } from '../src/permissions/usePermission';

export default function ScanScreen() {
  const [answer, request] = useCameraPermissions();
  const permission = usePermission(answer, request);
  return (
    <PermissionGate state={permission.state} onRetry={permission.retry}>
      <CameraView style={{ flex: 1 }} />
    </PermissionGate>
  );
}
```

1. In the app's folder run `npm ci`, then `npx expo start`. Expo prints a QR code and a menu.
2. In the simulator: press `i` for the iOS Simulator (needs Xcode on a Mac) or `a` for an Android emulator (needs Android Studio and a virtual device). The app opens in it.
3. On the person's phone: install Expo Go, Expo's ready-made preview app, once. With the phone on the same Wi-Fi as the computer, scan the QR code. The app opens in Expo Go from the computer; nothing is built or published.
4. Open the screen: the system asks once. Deny it, and the retry button asks again. Deny it for good in the phone's Settings, and the screen offers "Open settings" instead.

Left out: the scan itself and anything it does with a code (that is `device-pairing`'s), the app's own words, and asking for more than one permission on one screen.

## The files

Added, each under `code/src/permissions/`:

- `state.ts`: `permissionState`, which reads any Expo permission answer as one of the four states, and the type `PermissionState`.
- `controller.ts`: `createAskOnce`, the ask-once controller, with `open`, `retry` and `close`.
- `usePermission.ts`: a hook that takes an Expo permission hook's answer and its request function, and returns the state, an `ask` that follows the controller, and a `retry`. The screen asks once when it opens.
- `PermissionGate.tsx`: one component that shows its children when ready and a notice for each other state, with `DEFAULT_WORDS` for the words.

Replaced whole, at `code/`:

- `app.json`: the base's, with the `expo-camera` plugin added to its plugins, asking for the camera only (its microphone options are off), and the camera permission text "Allow this app to use the camera.", which the project replaces with its own sentence.

The tests are under `code/__tests__/`; see *The tests*.

## Generic names

- `PermissionState` and its four words, `loading`, `ready`, `denied` and `blocked`: the states, as this Recipe names them. A project may call them something else in its own screens.
- `DEFAULT_WORDS`: the gate's words, `loading`, `denied`, `retry`, `blocked` and `openSettings`. The project replaces each through the `words` prop.
- `ScanScreen`, in the example above: a screen of the project's own.

## What to wire

What a project connects to this feature, and where:

- The permission: pass the Expo hook's answer and request function to `usePermission`, from the screen that needs it: `useCameraPermissions` for the camera, and the matching permission hook of expo-media-library, expo-location or expo-notifications for the others; a package the base does not hold is the project's to add.
- The gate: wrap the thing that needs the permission in `PermissionGate`, with the hook's `state` and `retry`.
- The words: pass the project's own words as `words`. Any word left out takes its default.
- `app.json`: replaced whole by this Recipe's, which is the base's with the `expo-camera` plugin added and the text the system shows when it asks for the camera (on iOS, the usage description). Replace that sentence, "Allow this app to use the camera.", with the project's own. Any other permission's plugin and text are the project's to add.

It uses `expo-linking`, which the base already holds, for "Open settings". It adds no package, so the base's `package.json` and `package-lock.json` are laid unchanged.

## The tests

The tests are the reviewer's, written under `__tests__/` and run by Jest with Expo's own `jest-expo` preset. They prove:

- Each of the four states is reached from each answer shape: no answer, granted, not granted that can ask again (denied or undetermined), and not granted that cannot.
- The prompt is asked once on `undetermined`, and not again after a denial until a retry.
- A retry asks only while the screen is open and the state is `denied`; leaving the screen resets the controller.
- The gate shows its children when ready; the notice and a retry when denied; and the settings button and no retry when blocked. The project's words replace the defaults.

The house check runs this Recipe on the base with this feature laid over it, through `npm ci`, `npx jest --ci`, `npx expo lint` and `npx audit-ci@7.1.0`, which is skipped under `--offline`.

## Checks it meets

`none`: the Map this Recipe was built under lists no checks. What the tests model: the four states, the ask-once rule and its retry, and the gate's view for each state.
