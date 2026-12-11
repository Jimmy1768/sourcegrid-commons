Working with no signal: show what the app last read, keep writes made offline, and send them when a call next works.

# Offline sync

## What it is

Working with no signal, for the phone app, laid on the bare `mobile-app` base. It keeps what the app last read and shows it at once, keeps a write made with no signal in an outbox, and sends the outbox when a call next works. It uses AsyncStorage, which the base already holds, and the base's own API client, `src/api.ts`. Nothing here is a screen.

What it gives:

- `cachedGet(path)`, in `src/offline/cache.ts`: answers `{ cached, fresh }`. `cached` is the copy kept from the last read, at once, or `null`; `fresh` is the API's answer, which replaces the copy. With no signal (the base client's status 0), `fresh` is the kept copy, and nothing throws. Any other failure the API answers, a 401 or a 404, rejects `fresh` as the base client throws it. Each copy is kept under its API path and the identity of the credential the call was made with, so one person on a shared phone never reads what another read. `clearCache()` clears only the copies of the credential named, or of the one held now.
- `enqueue({ method, path, body })` and `flush()`, in `src/offline/outbox.ts`: an outbox of writes, kept in order under one AsyncStorage key, `offline-outbox`. `flush()` sends the held person's writes in the order they were made, through the base client. A write the server takes is removed. A write the server refuses with a 4xx other than 401 is dropped, named in the result, and flush goes on, since it will never be taken. No signal, a 401 or a 5xx stops flush, and that write and every one after it are kept for the next flush. At most 50 writes wait; one more is refused with `OutboxFullError`, never dropped. A write is sent only with the credential of the person who made it. `pending()` lists the held person's writes.
- `useOnline({ onOnline })`, in `src/offline/useOnline.ts`: whether the API was reached, from the answer of the last call the cache or the outbox made and a status call each time the app comes to the foreground. No package reads the phone's network state: a phone on a network that cannot reach the API is offline here. `onOnline` is called when the API is reached again after it was not, and each time the app comes to the foreground and reaches it.

What it guarantees: a read with no signal shows the last copy; a write made with no signal is kept, in order, until the server takes it or refuses it; nothing is dropped without being named. What it does not: it merges no conflicting edits, and the server's answer wins; writes are sent in the order they were made, not by any clock; it is not a database, and keeps one copy for each path.

## The files

Added, each under `code/src/offline/`:

- `cache.ts`: `cachedGet` and `clearCache`.
- `outbox.ts`: `enqueue`, `flush`, `pending`, `OUTBOX_LIMIT` and `OutboxFullError`.
- `useOnline.ts`: `useOnline`, and `noteCall`, which the cache and the outbox call after each call.
- `identity.ts`: the short name made from a credential that keeps one person's entries apart from another's. It is a digest, never the credential itself, since AsyncStorage is not encrypted; it separates people and is not a security boundary.

The tests are under `code/__tests__/`: `offline-cache.test.ts`, `outbox.test.ts` and `use-online.test.tsx`, the reviewer's; see *The tests*.

The rest of `code/` is the base's and stays as it is: AsyncStorage is already in the base's `package.json`, so this feature lays no `package.json`.

## Generic names

- `offline-cache:` and `offline-outbox`: the AsyncStorage keys. A project that already uses one of them renames it here.
- `/items`, `/notes`: example API paths in the tests.
- `rosa-credential`, `ben-credential`: two people's credentials in the tests.

## What to wire

This feature changes no file beneath it. What a project connects, and where:

- Reading: a screen that should work with no signal calls `cachedGet(path)` in place of the base client's call, shows `cached` at once, then `fresh` when it comes.
- Writing: where a write fails with the base client's status 0, the project calls `enqueue` with that write and tells the person it will be sent. A write that fails any other way is the project's to show.
- Flushing, in one place: the root layout, `app/_layout.tsx`, calls `useOnline({ onOnline: () => flush() })`, so the outbox is sent when the app comes to the foreground and after a good call that follows a failed one. A project that also flushes after its own calls does so where they succeed.
- Signing out: the project calls `clearCache()` before it clears the credential, so the copies of the person leaving go with them.

## The tests

The tests are the reviewer's, under `__tests__/`, with AsyncStorage replaced by its own published test mock and the base client's calls mocked. They prove:

- `cachedGet` answers the kept copy first, then fresh data, and keeps the fresh data.
- With no signal, the fresh answer is the kept copy, and nothing throws.
- An error the server answers is not hidden by the kept copy.
- Two people's caches never mix, and clearing one leaves the other.
- `flush` sends in the order the writes were made, with the person's credential.
- No signal stops flush and keeps that write and the rest, and a flush after reconnect empties the outbox.
- A write the server refuses with a 400 is dropped, and flush goes on.
- A 401 stops flush and keeps the write.
- The outbox refuses one write past its limit, by name, and drops none.
- Another person's writes are not sent with this person's credential.
- The hook follows the last call, and calls `onOnline` when the API is reached again; coming to the foreground asks the status call.

## Checks it meets

`none`: the Map this Recipe was built under lists no checks. What the tests model: the order and fate of each write, and whose copy a read sees.

## Not in this version

- Merging conflicting edits, or any rule but "the server's answer wins".
- Sending the outbox in the background while the app is closed.
- A screen that lists the waiting writes.
- Reading the phone's own network state through a package.
