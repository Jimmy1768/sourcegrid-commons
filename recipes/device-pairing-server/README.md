The server half of device pairing: a one-time code for a Dependent, the redeem a phone calls, the devices and removal.

# Device pairing (the server half)

## What it is

The API that answers the phone half, the `device-pairing` feature laid on the bare `mobile-app` base. It is laid on the api-service base with `api-sign-in` beneath it. A signed-in User asks for a one-time code for a Dependent of theirs, a phone redeems the code for a credential of its own, and the User sees which devices hold the Dependent and removes any of them. Its shape is RFC 8628's device authorization grant in spirit: a short-lived code shown on one screen and redeemed by another device.

What it gives, every route under `/api/v1` and every error in the API's one error shape:

- `Dependent` and `UserDependent`, the same tables, columns and uniqueness as linked-accounts names them: `dependents` (name, birthdate) and `user_dependents` (user, dependent, role, a caretaker unless given another, and relationship_label), one link for each pair. A User reaches only their own Dependents, through their own links. Another User's Dependent is 404 for every call here.
- `GET /api/v1/dependents`: needs a token. Answers `{ "dependents": [ { "id": 1, "name": "..." } ] }`, the User's own, so a console can choose one.
- `POST /api/v1/dependents/:dependent_id/pairing_codes`: needs a token. Answers 201 `{ "code": "...", "expires_at": "..." }`. The code is 32 lowercase hexadecimal characters from `SecureRandom.hex(16)`, shown once. The server keeps only its SHA-256 digest, the Dependent, the User who asked, `expires_at`, ten minutes on, and `used_at`. The server draws no QR: a client draws its own from the text.
- `POST /api/v1/device_links`: the redeem, with no sign-in. Body `{ code, device_name, platform }`, `platform` being `android` or `ios`; any other platform answers 400 with the code `bad_request` and leaves the code good. The code is trimmed and lowercased before it is read. A good code answers 200 `{ "credential": "...", "dependent_id": 1, "display_name": "..." }`: `credential` is the device's own new token, sent once and never again, and `display_name` is the Dependent's name. A code that is used, expired, unknown or malformed answers 404 with the same body for each, so nothing says which. Using a code is atomic: one conditional update on an unused, unexpired row, in one transaction with the credential's creation, so of two redeems of one code at once exactly one succeeds. Ten redeems in 3 minutes from one address is the limit, as for sign-in; past it the answer is 429 with the code `rate_limited`.
- The credential is an `ApiToken`, api-sign-in's model, of the User who asked for the code, kept as a digest only, with its `device_name`: trimmed and cut to 100 characters, and `Unknown device` when blank, as sign-in does. A `DeviceLink` binds that token to the Dependent with the `device_name` and `platform`. One credential per device and Dependent: a device that holds several Dependents holds several credentials, and no request header names the Dependent, because the credential already does. The phone half's `DEPENDENT_HEADER` is then the project's own, and optional.
- `GET /api/v1/dependents/:dependent_id/device_links`: needs a token. Answers `{ "device_links": [ ... ] }`, each with `id`, `device_name`, `platform`, `created_at` and `last_used_at`. Never a credential or its digest.
- `DELETE /api/v1/device_links/:id`: needs a token. Removes the link and revokes its credential by deleting its `ApiToken` row, as sign-out does, and answers 204. The same credential then gets a 401. Signing out with the credential removes its link too.
- A Dependent of the test login's, `Sample Dependent`, made by `db/seeds.rb` in development only.

Left out, each its own Recipe or a later version: the console's screen and the QR drawn from the code, making and changing Dependents, a call by which a device signs itself out, expiry of a credential, and a push to the phone.

## The files

Added:

- `app/models/dependent.rb`, `app/models/user_dependent.rb`: as linked-accounts has them, the Dependent with its pairing codes and device links.
- `app/models/pairing_code.rb`: the code, its digest, issuing one, and the atomic redeem.
- `app/models/device_link.rb`: a device paired with a Dependent, and revoking its credential.
- `app/controllers/api/v1/dependents_controller.rb`: the User's own Dependents.
- `app/controllers/api/v1/pairing_codes_controller.rb`: a code for a Dependent.
- `app/controllers/api/v1/device_links_controller.rb`: the redeem, the list and removal.
- `db/migrate/20261210120000_create_dependents.rb`, `db/migrate/20261210120001_create_user_dependents.rb`, `db/migrate/20261210120002_create_pairing_codes.rb` and `db/migrate/20261210120003_create_device_links.rb`. Their stamps are this Recipe's generation, later than api-sign-in's; the person's app gets its own.
- `test/fixtures/dependents.yml`, `test/fixtures/user_dependents.yml`, `test/integration/device_pairing_test.rb` and `test/models/pairing_code_test.rb`: the reviewer's; see *The tests*.

Changed, whole, each described under *What to wire*: `app/models/user.rb`, `config/routes.rb`, `db/seeds.rb`.

Not carried: `db/schema.rb`, which `bin/setup` writes from the migrations. No gem is added: the `Gemfile` and `Gemfile.lock` are the base's.

## Generic names

- `Dependent` and `dependents`: a person who does not sign in, acted for by the Users linked to them. A spec may call them something else; the tables, associations and routes follow the name.
- `UserDependent` and `user_dependents`: the link between a User and a Dependent they care for.
- `DeviceLink` and `device_links`: a device paired with a Dependent, holding a credential of its own.
- pairing code, `PairingCode` and `pairing_codes`: the one-time code a User asks for and a device redeems.
- `device_name`: what the device calls itself, kept with its credential and its link so a User can tell devices apart.
- `platform`: `android` or `ios`, the device's system.
- `credential`: the device's own token, answered once by the redeem and sent as `Authorization: Bearer <credential>` after.
- `Sample Dependent`: the development Dependent in `db/seeds.rb`. The person's app gets its own.

## What to wire

Each file beneath that this feature changes, and what the change does:

- `app/models/user.rb`: api-sign-in's, with `has_many :user_dependents` and `has_many :dependents, through: :user_dependents` added, through which every call here finds a Dependent.
- `config/routes.rb`: api-sign-in's, with `resources :dependents, only: :index`, inside it `resources :pairing_codes, only: :create` and `resources :device_links, only: :index`, and beside it `resources :device_links, only: %i[create destroy]`, under `/api/v1`. Every other route stays as it was.
- `db/seeds.rb`: api-sign-in's test login, with one Dependent linked to it, in development only.

A project that also lays linked-accounts on a web base has the same two tables there; on this API base it gets its Dependents from its own routes, or from the seeds in development.

## The tests

The tests are the reviewer's, written under `test/` with `dependents` and `user_dependents` fixtures beside api-sign-in's `users`. They prove:

- A signed-in User gets a code for their Dependent, 32 lowercase hexadecimal characters, and 404 for another User's.
- Only the code's digest is stored.
- A good redeem returns 200 with the three fields, and the credential works as a bearer token against `GET /api/v1/me`.
- The same code redeemed twice gives 200, then 404.
- An expired code gives 404, past ten minutes.
- An unknown, a malformed and a blank code each give 404 with the identical body.
- A code with surrounding whitespace and capitals works.
- A device that redeems codes for two Dependents holds two credentials.
- The list shows the devices and never a credential.
- Removing a device revokes its credential, which then gets 401, and leaves the other devices.
- Another User's device link is 404 to list and to remove.
- `GET /api/v1/dependents` lists the User's own Dependents.
- A platform other than `android` or `ios` is refused and leaves the code good.
- Of two claims on one code row, each read before either, exactly one wins; of two redeems of one code, exactly one makes a credential; a redeem whose link cannot be made leaves the code unused and makes no credential.

## Checks it meets

`none`: the Map this Recipe was built under lists no checks. What the tests model: the redeem the phone half calls and its one confirming answer, and the code's rules: once, ten minutes, digest only.
