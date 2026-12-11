The console of device pairing: a Dependent's page shows a one-time QR code, lists the paired phones, removes one.

# Device pairing (the console)

## What it is

The console of device pairing, laid on the `web-app` base with `sign-in` and `linked-accounts` beneath it. A signed-in person opens a page for one of their Dependents, presses "Pair a phone", and sees a one-time code as a QR to scan with the phone, with the code as text beneath it. The page lists the phones paired with the Dependent and removes any of them.

The console lives on the web app, which already has sign-in, `User` and `Dependent`; api-service has no screens. So this Recipe carries its own copy of the server half's pairing tables and redeem route, under the same names, columns and behaviour as `recipes/device-pairing-server`: a phone built from `recipes/device-pairing` pairs with this app unchanged. A project that runs the console and a separate API as two apps lays the server half on the API and makes one of them the one that keeps the pairings; this Recipe chose the web app, so the redeem lives here too.

What it gives:

- `GET /dependents/:dependent_id/devices`: the page. A "Pair a phone" button, and the paired phones, each with its name, platform, when it was paired, and a "Remove" button.
- `POST /dependents/:dependent_id/pairing_codes`: makes a code and shows the page with it. The code is 32 lowercase hexadecimal characters from `SecureRandom.hex(16)`, shown once, as a QR drawn by `RQRCode::QRCode.new(code).as_svg(use_path: true, viewbox: true)` and as text. The server keeps only its SHA-256 digest; it is good once and for ten minutes.
- `DELETE /device_links/:id`: removes the phone and revokes its credential by deleting its token.
- `POST /api/v1/device_links`: the redeem, with no sign-in, exactly as the server half answers it. Body `{ code, device_name, platform }`; 200 `{ "credential": "...", "dependent_id": 1, "display_name": "..." }`; 404 with the same body for a code that is used, expired, unknown or malformed; 400 for a platform other than `android` or `ios`; ten redeems in 3 minutes from one address. It is an API controller, with no session, no browser check and no forgery protection, which a phone has no form token for.
- A Dependent that is not the signed-in person's is 404 for every one of these. Removing a Dependent, as linked-accounts does when its last caretaker leaves, revokes its phones' credentials.

## The files

Added:

- `app/models/api_token.rb`: api-sign-in's, unchanged: the credential, digest only, with its `device_name`.
- `app/models/pairing_code.rb` and `app/models/device_link.rb`: the server half's, unchanged.
- `app/controllers/devices_controller.rb`: the page.
- `app/controllers/pairing_codes_controller.rb`: a code, shown on the page.
- `app/controllers/device_links_controller.rb`: removing a phone.
- `app/controllers/api/v1/device_links_controller.rb`: the redeem.
- `app/helpers/pairing_codes_helper.rb`: the QR, drawn as SVG.
- `app/views/devices/index.html.erb`: the page.
- `db/migrate/20261211140000_create_api_tokens.rb`, `db/migrate/20261211140001_create_pairing_codes.rb` and `db/migrate/20261211140002_create_device_links.rb`: api-sign-in's and the server half's tables, the same columns, with this Recipe's stamps, later than linked-accounts'; the person's app gets its own.
- `test/controllers/devices_controller_test.rb` and `test/integration/device_pairing_redeem_test.rb`: the reviewer's; see *The tests*.

Changed, whole, each described under *What to wire*: `Gemfile`, `Gemfile.lock`, `app/models/user.rb`, `app/models/dependent.rb`, `config/routes.rb`.

Not carried: `db/schema.rb`, which `bin/setup` writes from the migrations.

## Generic names

- `Dependent`, `UserDependent`: linked-accounts' names, unchanged.
- `DeviceLink`, pairing code (`PairingCode`), `ApiToken`, `device_name`, `platform`, `credential`: the server half's and api-sign-in's names, unchanged, so the phone half reads them as it does from the server half.
- "Pair a phone", "Remove": the page's words. The project replaces them with its own.

## What to wire

Each file beneath that this feature changes, and what the change does:

- `Gemfile`: sign-in's, with `gem "rqrcode"` added after the Solid gems, to draw the QR.
- `Gemfile.lock`: sign-in's lock, with `rqrcode` 3.2.0 and what it needs, `rqrcode_core` 2.1.0 and `chunky_png` 1.4.0, each with its checksum, made by `bundle lock`. No gem already in the lock moves.
- `app/models/user.rb`: linked-accounts', with `has_many :api_tokens, dependent: :destroy` added.
- `app/models/dependent.rb`: linked-accounts', with `has_many :pairing_codes, dependent: :delete_all` and `has_many :device_links, dependent: :destroy` added, so removing a Dependent revokes its phones' credentials.
- `config/routes.rb`: linked-accounts', with `resources :devices, only: :index` and `resources :pairing_codes, only: :create` inside `resources :dependents`, and `resources :device_links, only: :destroy` and, under `/api/v1`, `resources :device_links, only: :create` added. Every other route stays as it was.

What a project connects, and where:

- The link to the page, on the Dependent's own page, `app/views/dependents/show.html.erb`, which this Recipe does not change: `<%= link_to "Phones", dependent_devices_path(@dependent) %>`.
- The phone: a build of `recipes/device-pairing`, pointed at this app's address.
- Two apps: a project that also runs an API with `recipes/device-pairing-server` decides which one keeps the pairings, and lays the redeem on that one only.

## The tests

The tests are the reviewer's, written under `test/` with sign-in's `users` and linked-accounts' `dependents` and `user_dependents` fixtures. They prove:

- The page of an own Dependent shows the button and the paired phones.
- Another person's Dependent is 404 to the page and to a code.
- A code is shown as the QR rqrcode draws of it, with the same options, and as text; only its SHA-256 digest is kept, and no plaintext.
- Removing a phone deletes its link and its token, and another person's phone is 404.
- Removing a Dependent revokes its phones' credentials.
- The shown code redeems for the three fields, and the credential is found by ApiToken's digest lookup.
- The second redeem of a code is 404, and so is an expired code.
- An unknown, a malformed and a blank code each give 404 with the identical body.
- A code with surrounding whitespace and capitals works.
- A platform other than `android` or `ios` is 400 and leaves the code good.

## Checks it meets

`none`: the Map this Recipe was built under lists no checks. What the tests model: the server half's contract, answered from the web app, and whose Dependents a person reaches.

## Not in this version

- Bearer calls with the credential on this app; the phone's other calls are the project's own.
- Naming a phone from the console, or a phone signing itself out.
- Expiry of a credential.
