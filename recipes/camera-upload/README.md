Take a photo or choose one, and send it to the API's uploads, with the camera behind the permission gate.

# Camera upload

## What it is

Sending a photo from the phone, laid on the bare `mobile-app` base with `app-permissions` beneath it. A person takes a photo with the camera, or chooses one from the phone's photos, sees it, and sends it to the API. The API side is `recipes/api-file-uploads`, laid on api-service: its `POST /api/v1/uploads` takes the file in the multipart field `file`, with the person's credential.

What it gives:

- `takePhoto()` and `choosePhoto()`, in `src/upload/pick.ts`: images only, at quality 0.8. Each answers `{ uri, name, mimeType }`, with `size` when the phone says it, or `null` when the person cancels.
- `sendUpload(file, credential)`, in `src/upload/send.ts`: a multipart `POST /api/v1/uploads` with the file in the field `file` and `Authorization: Bearer <credential>`, at the base's configured address (`apiBaseUrl()` in `src/api.ts`). The base's client sends JSON only, so this one call is made with `fetch` itself, with the same address and header. A file over 10485760 bytes, the server's default limit, is refused before anything is sent. A 201 with `{ id, filename, byte_size }` is `success`; a 413, a 401, any other answer and a server that cannot be reached are each `invalid`, with the reason.
- `app/upload.tsx`: the screen, at `/upload`. "Take a photo", behind app-permissions' `PermissionGate` for the camera, so its states and its ask-once rule are that Recipe's; "Choose a photo", through the system's own picker, which asks no permission; a preview; Send; and a line saying what happened.

## The files

Added:

- `src/upload/pick.ts`: `takePhoto`, `choosePhoto` and the picked file's shape.
- `src/upload/send.ts`: `sendUpload`, `MAX_UPLOAD_BYTES` and the path it posts to.
- `app/upload.tsx`: the screen.
- `__tests__/upload-pick.test.ts`, `__tests__/upload-send.test.ts` and `__tests__/upload-screen.test.tsx`: the reviewer's; see *The tests*.

Changed, whole, each described under *What to wire*:

- `package.json`: the base's, with `expo-image-picker` added to its dependencies.
- `package-lock.json`: the base's lock, with `expo-image-picker` and the package it needs added.
- `app.json`: app-permissions', with the `expo-image-picker` plugin and its permission texts added to its plugins.

Left as the base has it: `.gitignore`, the same file, carried because a Recipe that carries a `package.json` carries its `.gitignore`.

## Generic names

- "Allow this app to use the camera." and "Allow this app to read your photos.": the permission texts in `app.json`. The project replaces each with its own sentence.
- `/upload`: the screen's route.
- `credential`: the signed-in person's token, from the base's session.
- `a.jpg`, `file:///photos/a.jpg`: the file in the tests.

## What to wire

Each file beneath that this feature changes, and what the change does:

- `package.json`: the base's, with `expo-image-picker` at `~17.0.11`, the version Expo SDK 54 asks for (`npx expo install` chose it). No other dependency moves.
- `package-lock.json`: the base's lock, with `expo-image-picker` and `expo-image-loader`, which it needs, added; no version already in the lock moves.
- `app.json`: app-permissions' file, with the `expo-image-picker` plugin added to its plugins: the photos text "Allow this app to read your photos.", the camera text "Allow this app to use the camera.", and `microphonePermission: false`, so no microphone is asked for. Replace both sentences with the project's own.

What a project connects, and where:

- A way to the screen: a link or button to `/upload` from a screen of the project's own.
- Sign-in: the screen sends with the credential the base's session holds; a person with none is told to sign in. The mobile-sign-in feature puts one there.
- The API: `recipes/api-file-uploads` on the server, with its `UPLOAD_MAX_BYTES` at least 10485760, or `MAX_UPLOAD_BYTES` here lowered to match.

## The tests

The tests are the reviewer's, under `__tests__/`, with expo-image-picker, the secure store and `fetch` mocked. They prove:

- A cancelled pick is `null`; a taken photo is the file, asked for as an image at quality 0.8; a chosen photo with no name or type is named from its path.
- Send posts a multipart body with the field `file`, the credential, to the base's address.
- A file over the limit makes no request.
- A 413, a 401 and an unreachable server are each `invalid`, and so is a 201 whose body lacks the fields.
- With the camera denied, the screen shows the gate's notice in place of "Take a photo", and "Choose a photo" stays.
- With the camera granted, the screen offers both buttons and Send.

## Checks it meets

`none`: the Map this Recipe was built under lists no checks. What the tests model: the call api-file-uploads takes, and the camera's permission states.

## Not in this version

- Direct upload from the phone to a cloud service.
- Image variants, such as a thumbnail made on the server.
- Video, and more than one photo at a time.
- Listing or deleting what was sent: api-file-uploads' other calls, for a screen of the project's own.
