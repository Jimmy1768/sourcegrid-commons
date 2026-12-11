require "test_helper"

class UploadsTest < ActionDispatch::IntegrationTest
  PNG = "\x89PNG\r\n\x1A\n".b + ("\x00".b * 64)

  setup do
    @user = users(:one)
    @token = signed_in_token(@user.email_address)
  end

  test "an upload and its download round-trip the bytes exactly" do
    bytes = SecureRandom.random_bytes(4096)
    send_file bytes, filename: "notes.bin"

    assert_response :created
    body = response.parsed_body
    assert_equal %w[ byte_size content_type filename id ], body.keys.sort
    assert_equal [ "notes.bin", bytes.bytesize ], body.values_at("filename", "byte_size")

    get "/api/v1/uploads/#{body['id']}/file", headers: bearer(@token)

    assert_response :ok
    assert_equal bytes, response.body.b
  end

  test "the download is an attachment and carries nosniff" do
    send_file PNG, filename: "picture.png"
    get "/api/v1/uploads/#{response.parsed_body['id']}/file", headers: bearer(@token)

    assert_response :ok
    assert_match(/\Aattachment/, response.headers["Content-Disposition"])
    assert_equal "nosniff", response.headers["X-Content-Type-Options"]
    assert_equal "image/png", response.media_type
  end

  test "the content type is read from the bytes, not from the client's header" do
    send_file PNG, filename: "picture.png", declared_type: "text/html"

    assert_response :created
    assert_equal "image/png", response.parsed_body["content_type"]
  end

  test "metadata and the list show only the user's own, newest first" do
    send_file "first", filename: "first.txt"
    first = response.parsed_body["id"]
    send_file "second", filename: "second.txt"
    second = response.parsed_body["id"]
    other = User.create!(email_address: "two@example.com", password: "password")
    theirs = other.uploads.create!(file: { io: StringIO.new("theirs"), filename: "theirs.txt" })

    get "/api/v1/uploads", headers: bearer(@token)
    assert_response :ok
    assert_equal [ second, first ], response.parsed_body["items"].map { |item| item["id"] }
    assert_equal %w[ items page pages size total ], response.parsed_body.keys.sort

    get "/api/v1/uploads/#{first}", headers: bearer(@token)
    assert_response :ok
    assert_equal "first.txt", response.parsed_body["filename"]
    assert_not_equal theirs.id, first
  end

  test "another user's upload is 404 to each read and to delete" do
    other = User.create!(email_address: "two@example.com", password: "password")
    theirs = other.uploads.create!(file: { io: StringIO.new("theirs"), filename: "theirs.txt" })

    get "/api/v1/uploads", headers: bearer(@token)
    assert_not_includes response.parsed_body["items"].map { |item| item["id"] }, theirs.id
    get "/api/v1/uploads/#{theirs.id}", headers: bearer(@token)
    assert_response :not_found
    get "/api/v1/uploads/#{theirs.id}/file", headers: bearer(@token)
    assert_response :not_found
    delete "/api/v1/uploads/#{theirs.id}", headers: bearer(@token)
    assert_response :not_found
    assert Upload.exists?(theirs.id)
  end

  test "a request with no file is 400" do
    post "/api/v1/uploads", params: { note: "no file" }, headers: bearer(@token)

    assert_response :bad_request
    assert_equal "bad_request", response.parsed_body["error"]["code"]
  end

  test "a file larger than UPLOAD_MAX_BYTES is 413 and is not kept" do
    previous = ENV["UPLOAD_MAX_BYTES"]
    ENV["UPLOAD_MAX_BYTES"] = "10"

    assert_no_difference [ "Upload.count", "ActiveStorage::Blob.count" ] do
      send_file "eleven bytes", filename: "big.txt"
    end
    assert_response 413
    assert_equal "payload_too_large", response.parsed_body["error"]["code"]
  ensure
    ENV["UPLOAD_MAX_BYTES"] = previous
  end

  test "delete removes the upload and its stored file, so a second read is 404" do
    send_file "to delete", filename: "gone.txt"
    id = response.parsed_body["id"]
    blob = Upload.find(id).file.blob

    delete "/api/v1/uploads/#{id}", headers: bearer(@token)
    assert_response :no_content

    assert_not ActiveStorage::Blob.exists?(blob.id)
    assert_not blob.service.exist?(blob.key)
    get "/api/v1/uploads/#{id}", headers: bearer(@token)
    assert_response :not_found
    get "/api/v1/uploads/#{id}/file", headers: bearer(@token)
    assert_response :not_found
  end

  test "every call needs a token" do
    get "/api/v1/uploads"

    assert_response :unauthorized
  end

  private
    def signed_in_token(email_address)
      post "/api/v1/sessions", params: { email_address: email_address, password: "password" }, as: :json
      assert_response :ok
      response.parsed_body["token"]
    end

    def send_file(bytes, filename:, declared_type: "application/octet-stream")
      file = Rack::Test::UploadedFile.new(StringIO.new(bytes), declared_type, true, original_filename: filename)
      post "/api/v1/uploads", params: { file: file }, headers: bearer(@token)
    end

    def bearer(token)
      { "Authorization" => "Bearer #{token}" }
    end
end
