Confirm the address at sign-up and on change, with a signed expiring link and a held page until it is confirmed.

# Email-verification

## What it is

Devise-style email confirmation without the Devise gem, laid on the web-app base with sign-in beneath it.

- Self sign-up at `/registration/new`, from an email address and a password, leaves the account unconfirmed and sends one confirmation mail to the local inbox.
- A user must have a confirmed address before opening any page except the sign-in pages, password reset, sign-up, the check-your-email page, the confirmation link itself, and the change-address page. `ApplicationController` adds this gate beside sign-in's `Authentication`.
- The confirmation mail carries a signed link that expires in 2 days. Opening it confirms the address and lets the person through to the app; a link that has expired, been altered, or is opened a second time says plainly that it is no good and changes nothing.
- A confirmed user can ask for a new address. The old address stays the one they sign in with and works until the new one is confirmed. The request sends the link to the new address and a change notice to the old one.
- The resend is limited to 10 requests in 3 minutes, the same limit sign-in uses for its sign-in and reset requests, and refuses in the same way. It counts in its own in-memory store, because the base's test environment uses a cache store that counts nothing and the limit would never be reached there; the count is kept per process, so an app run as several processes can give that one `rate_limit` line a shared store.
- In development, mail is written to files under `tmp/mails/`, the local inbox sign-in already sets up.

## The files

Added:

- `app/models/concerns/confirmable.rb` - the token, the confirmed state, confirming the address, and sending the mails.
- `app/controllers/registrations_controller.rb` - the sign-up page and what a sign-up does.
- `app/controllers/email_verifications_controller.rb` - the confirmation link, the check-your-email page, and the resend.
- `app/controllers/email_changes_controller.rb` - the change-address page and what asking for a new address does.
- `app/mailers/email_verification_mailer.rb` - the confirmation mail and the change notice.
- `app/views/registrations/new.html.erb` - email address and password.
- `app/views/email_verifications/pending.html.erb` - check your email, with a resend button.
- `app/views/email_changes/new.html.erb` - ask for a new address.
- `app/views/email_verification_mailer/confirmation.html.erb` and `confirmation.text.erb` - the confirmation mail.
- `app/views/email_verification_mailer/change_notice.html.erb` and `change_notice.text.erb` - the note to the old address.
- `db/migrate/20261117120000_add_email_verification_to_users.rb` - the three columns on the users table sign-in made.
- `test/fixtures/users.yml` - this Recipe's own copy of sign-in's users fixture, with both users confirmed.
- `test/integration/email_verification_test.rb` - the reviewer's test; see *The tests*.

Changed, whole, each described under *What to wire*:

- `app/models/user.rb`
- `app/controllers/application_controller.rb`
- `config/routes.rb`
- `db/seeds.rb`

Not carried: `db/schema.rb`, which `bin/setup` writes from the migrations.

## Generic names

- `User`, `confirmed_at`, `unconfirmed_email` and `last_email_sent_at` are the model and its confirmation columns. A spec that renames `User` follows the name through the table, the association and `Current`.
- `person@example.com` and `test-login` are the development test login sign-in already seeds; this Recipe confirms that login when it runs the seeds.
- `unconfirmed@example.com` is a second development login, left unconfirmed so a person can see the check-your-email page.
- `one@example.com` and `two@example.com`, with the password `password`, are the tests' own fixture users in the carried `test/fixtures/users.yml`, not the person's.

## What to wire

Each file beneath that this feature changes, and what the change does:

- `app/models/user.rb`: includes `Confirmable`, validates the email address, and normalizes the held unconfirmed address.
- `app/controllers/application_controller.rb`: adds the confirmed-address gate beside `Authentication`, and `allow_unconfirmed_access` so a controller can open pages to an unproved account.
- `config/routes.rb`: sign-up, the confirmation link, the check-your-email page, the resend, and the change of address.
- `db/seeds.rb`: the sign-in test login is confirmed, and an unconfirmed test login is left in development only.
- `test/fixtures/users.yml`: this Recipe's own copy of sign-in's users fixture, both users given a confirmed time. It lays over sign-in's file when the app is assembled.

## The tests

Seven tests come along, under `code/test/`, one for each phrase except the bad-link example, which takes two. Each is declared through Rails' own test declaration so the phrase reads whole in the test file.

- a sign-up makes an unconfirmed account and sends one mail - the account starts unconfirmed and exactly one confirmation mail is sent.
- an unconfirmed account is held at the check-your-email page - the gate holds the account there, and a page the app opens to unproved accounts is not held.
- the confirmation link confirms the address and opens the app - the link marks the address confirmed and the person reaches the app.
- an expired or altered link changes nothing and says so - expiration or tampering leaves the account alone and says the link is no good.
- a second use of a confirmation link changes nothing and says so - a used link cannot confirm twice.
- a change of address keeps the old one working until the new one is confirmed - the old address still signs in until the link to the new one is opened.
- a resend is refused once sign-in's own limit is reached - sign-in's limit refuses the resend and a request within the limit is let through.

## Checks it meets

By the New software Map's names, output `new-software/web-app/email-verification`:

- "A sign-up leaves the account unconfirmed and sends one mail to the local inbox": a sign-up makes an unconfirmed account and sends one mail.
- "An unconfirmed person is held at the check-your-email page on every page but the ones the app opens": an unconfirmed account is held at the check-your-email page, and that test also shows an opened page is not held.
- "The link in that mail confirms the address and lets the person through to the app": the confirmation link confirms the address and opens the app.
- "A confirmation link that has expired, has been altered, or is opened a second time says plainly that it is no good and changes nothing": an expired or altered link changes nothing and says so, and a second use of a confirmation link changes nothing and says so.
- "A change of address keeps the old address working until the new one is confirmed": a change of address keeps the old one working until the new one is confirmed.
- "A resend is refused after the number of requests sign-in itself refuses": a resend is refused once sign-in's own limit is reached, and that test also shows a request within the limit is let through.
