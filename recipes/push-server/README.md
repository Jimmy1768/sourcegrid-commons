Push to phones from the API: a phone registers its Expo push address, and the project's code notifies a person's phones.

# Push server

## What it is

Push notifications for the api-service base, laid with `api-sign-in` beneath it. A signed-in phone registers the push address Expo's service gave the app, and the project's own code sends a notification to every phone a person has registered.

What it gives, every route under `/api/v1`, each needing a token, every error in the API's one error shape:

- `PushToken`: one phone's push address, its `platform`, its `device_name` and when it was last registered (`last_seen_at`), held by the User signed in on it. A User has many. An address is kept once.
- `POST /api/v1/push_tokens`: registers `{ token, platform, device_name }`. A new address answers 201, and an address already held, by this User or another, moves to this User, is updated and answers 200, never a second row. Either answers `{ "id": 1, "platform": "ios", "device_name": "..." }`. A token not of the form `ExponentPushToken[...]` or `ExpoPushToken[...]` answers 400 with the code `bad_request`, and so does a `platform` other than `android` or `ios`. The `device_name` is read as sign-in reads it: trimmed, cut to 100 characters, and `Unknown device` when blank.
- `DELETE /api/v1/push_tokens/:id`: removes one of the User's own addresses, 204. Another User's is 404.
- `PushNotifier.deliver(user, title:, body:, data: {})`: sends one notification to each of the User's addresses, in requests of at most 100 messages, to Expo's push endpoint `https://exp.host/--/api/v2/push/send`, or to `EXPO_PUSH_URL` when it is set. It answers a result: the tickets of the messages that went, the errors the service gave, the addresses it removed, and the failures of requests that did not go. An address the service answers `DeviceNotRegistered` for is deleted. Any other error comes back in the result and is never raised. A request that fails as a whole comes back as a failure and keeps every address. A User with no address sends nothing.

Where it sends: to Expo's push service, at run time, when the project's code calls `PushNotifier.deliver`, and nowhere else. Nothing is sent at boot, by the seeds or by the tests. What is sent is each push address, the title, the body and the data; what goes in them is the person's app's to decide, and the service sees it.

## The files

Added:

- `app/models/push_token.rb`: the push address, its format, and registering one.
- `app/services/push_notifier.rb`: sending, its batches, its transport, and what it does with each answer.
- `app/controllers/api/v1/push_tokens_controller.rb`: register and remove.
- `db/migrate/20261211120000_create_push_tokens.rb`, with the unique index on the address. Its stamp is this Recipe's generation; the person's app gets its own.
- `test/integration/push_tokens_test.rb` and `test/services/push_notifier_test.rb`: the reviewer's; see *The tests*.

Changed, whole, each described under *What to wire*: `app/models/user.rb`, `config/routes.rb`.

Not carried: `db/schema.rb`, which `bin/setup` writes from the migrations. No gem is added: the request is made with Net::HTTP, which Ruby ships, and the `Gemfile` and `Gemfile.lock` are the base's. `db/seeds.rb` is api-sign-in's, unchanged: no seed makes an address or sends.

## Generic names

- `PushToken` and `push_tokens`: a phone's push address. A spec may call it a device or a subscription; the table, the association and the route follow the name.
- `token`: the address itself, as Expo's service gave it to the app.
- `platform`: `android` or `ios`, the phone's system.
- `device_name`: what the phone calls itself, so a person can tell their phones apart.
- `PushNotifier` and `deliver`: the one way the project sends.
- `EXPO_PUSH_URL`: the variable that names another endpoint, for a test server or a proxy.

## What to wire

Each file beneath that this feature changes, and what the change does:

- `app/models/user.rb`: api-sign-in's, with `has_many :push_tokens, dependent: :destroy` added.
- `config/routes.rb`: api-sign-in's, with `resources :push_tokens, only: %i[create destroy]` added under `/api/v1`. Every other route stays as it was.

What a project connects, and where:

- The phone: after sign-in, it asks for permission, gets its Expo push address and calls `POST /api/v1/push_tokens`. On sign-out it calls `DELETE /api/v1/push_tokens/:id` with the id it was answered.
- Sending: the project's own code calls `PushNotifier.deliver(user, title:, body:, data:)` where something happens that a person should hear about, and reads the result.
- Production: the server must reach `exp.host` over https. Expo's access token, for a project that turns on enhanced push security, is the project's to add to the transport's headers.

## The tests

The tests are the reviewer's, written under `test/` beside api-sign-in's `users` fixture. The sending tests pass a fake transport that records each request and answers as Expo's service does; no test opens a connection. They prove:

- Registering makes the address for the signed-in User, with the `device_name` trimmed.
- Registering the same address under another User moves it without a duplicate, and answers 200.
- A malformed token and a bad platform are 400.
- Removal works for the User's own address, and another User's is 404.
- Registering needs a token.
- One request carries the title, body and data to each address; 250 addresses go in three requests of at most 100 messages.
- `DeviceNotRegistered` removes exactly that address, and other errors are returned.
- A transport failure is returned and keeps every address.
- A User with no address sends nothing.
- `EXPO_PUSH_URL` names another endpoint.

## Checks it meets

`none`: the Map this Recipe was built under lists no checks. What the tests model: registering an address once, and Expo's documented answer to a send.

## Not in this version

- The phone half: asking for permission, getting the address and registering it.
- Expo's receipts, read after the tickets to learn whether each message arrived.
- Sending through a background job.
- The notify channel, which is the web-app feature `notify`'s.
