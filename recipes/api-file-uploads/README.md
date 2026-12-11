File uploads for the API: a client with a token sends a file and gets it back, kept on the server's own disk.

# API file uploads

## What it is

File uploads for the api-service base, laid with `api-sign-in` beneath it. A phone, or any client with a token, sends a file to the API, lists its own files, reads one's details, downloads its bytes and deletes it. The files are kept by Active Storage, which ships with Rails, on the server's own disk. It is the API counterpart of the registry row `file-uploads`, which is the web-app version.

What it gives, every route under `/api/v1`, each needing a token, every error in the API's one error shape:

- `Upload`: one file a User sent, its bytes kept by Active Storage (`has_one_attached :file`). A User has many.
- `POST /api/v1/uploads`: a multipart request with the file in the field `file`. Answers 201 `{ "id": 1, "filename": "...", "content_type": "...", "byte_size": 1024 }`. A request with no file answers 400 with the code `bad_request`. A file larger than `UPLOAD_MAX_BYTES`, 10485760 (10 MiB) when it is not set, answers 413 with the code `payload_too_large`, and nothing is kept. The content type is the one Active Storage identifies from the bytes, then the file's name; the type the client declares is not read, and nothing is decided on it.
- `GET /api/v1/uploads`: the User's own files, newest first, paged as the base's list call pages: `{ "items": [ ... ], "page": 1, "size": 25, "total": 2, "pages": 1 }`.
- `GET /api/v1/uploads/:id`: one of the User's own files, in the same shape as the upload's answer.
- `GET /api/v1/uploads/:id/file`: the bytes, streamed from storage as an attachment (`Content-Disposition: attachment`), never shown inline, with `X-Content-Type-Options: nosniff`, and the content type Active Storage serves it as: the stored one, except that a type a browser would run, such as HTML or SVG, goes as `application/octet-stream`.
- `DELETE /api/v1/uploads/:id`: deletes the upload and its stored file, 204. A second read of it is 404.
- Another User's upload is 404 for each of the three reads and for delete.

Where the files are: on the server's disk, under `storage/` in development and production and `tmp/storage/` in the tests, by the `local` service in `config/storage.yml`. Active Storage's own public routes are not drawn, so a file is reached only through the calls above, which need a token.

## The files

Added:

- `app/models/upload.rb`: the upload, its file, and what the API says about it.
- `app/controllers/api/v1/uploads_controller.rb`: send, list, read and delete.
- `app/controllers/api/v1/upload_files_controller.rb`: the download, in a controller of its own, since streaming makes every action of a controller a live one.
- `config/storage.yml`: the `local` disk service. The base has none.
- `db/migrate/20261211130000_create_active_storage_tables.rb`: Active Storage's three tables, copied unchanged from the migration template of the installed Rails (activestorage 8.1.4.1, `db/migrate/20170806125915_create_active_storage_tables.rb`), as `bin/rails active_storage:install` would copy it.
- `db/migrate/20261211130001_create_uploads.rb`: the uploads table. The two stamps are this Recipe's generation; the person's app gets its own.
- `test/integration/uploads_test.rb`: the reviewer's; see *The tests*.

Changed, whole, each described under *What to wire*: `.gitignore`, `config/application.rb`, `app/models/user.rb`, `config/routes.rb`.

Not carried: `db/schema.rb`, which `bin/setup` writes from the migrations. No gem is added: Active Storage and Marcel, which identifies a file's type, come with Rails, and the `Gemfile` and `Gemfile.lock` are the base's.

## Generic names

- `Upload` and `uploads`: one file a User sent. A spec may call it an attachment or a document; the table, the association and the routes follow the name.
- `file`: the multipart field, and the attachment's name.
- `UPLOAD_MAX_BYTES`: the largest file taken, in bytes.
- `local`: the Active Storage service, the server's own disk.

## What to wire

Each file beneath that this feature changes, and what the change does:

- `config/application.rb`: the api-service base's, with `require "active_storage/engine"` added to the frameworks it loads, `config.active_storage.service = :local`, and `config.active_storage.draw_routes = false`, so Active Storage's public routes are not drawn.
- `.gitignore`: the base's, with `/storage/*` added, so the files kept in development are never committed. `tmp/storage/` is under `/tmp/*`, which the base already ignores.
- `app/models/user.rb`: api-sign-in's, with `has_many :uploads, dependent: :destroy` added.
- `config/routes.rb`: api-sign-in's, with `resources :uploads, only: %i[index show create destroy]` and `get "uploads/:id/file", to: "upload_files#show", as: :upload_file` added under `/api/v1`. Every other route stays as it was.

What a project connects, and where:

- The phone, or any client: sends the file as `multipart/form-data` with a bearer token, and keeps the `id` it is answered.
- A size limit in front of the app: `UPLOAD_MAX_BYTES` is checked once the request has arrived, so a web server or proxy in front of the app sets its own body limit at least as large.
- Production: the server's disk must be kept across deploys, or the project moves to a cloud service. S3 and the other cloud services are Active Storage's own, set in `config/storage.yml` with the service's gem; for S3 that is aws-sdk-s3, which this Recipe does not add, since adding it is a download.

## The tests

The tests are the reviewer's, written under `test/` beside api-sign-in's `users` fixture. Files are kept under `tmp/storage/`. They prove:

- An upload and its download round-trip the bytes exactly.
- The download is an attachment and carries `nosniff`.
- The content type is read from the bytes, not from the client's header.
- Metadata and the list show only the User's own, newest first, paged.
- Another User's upload is 404 to each read and to delete.
- A request with no file is 400.
- A file larger than `UPLOAD_MAX_BYTES` is 413 and is not kept.
- Delete removes the upload and its stored file, so a second read is 404.
- Every call needs a token.

## Checks it meets

`none`: the Map this Recipe was built under lists no checks. What the tests model: whose files a User reaches, and that the bytes come back exactly.

## Not in this version

- Image variants, which need an image library and its gem.
- Direct upload from a phone to a cloud service.
- Cloud storage: S3 and the others are Active Storage's own, added with their gem.
- Scanning a file for malware.
