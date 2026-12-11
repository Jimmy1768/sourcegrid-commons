require "test_helper"

class PushTokensTest < ActionDispatch::IntegrationTest
  setup do
    @user = users(:one)
    @token = signed_in_token(@user.email_address)
  end

  test "registering a push token makes it for the signed-in user" do
    register "ExponentPushToken[abc123]", device_name: "  Hall phone  "

    assert_response :created
    body = response.parsed_body
    assert_equal %w[ device_name id platform ], body.keys.sort
    assert_equal "Hall phone", body["device_name"]
    assert_equal @user, PushToken.find(body["id"]).user
  end

  test "registering the same token again under another user moves it without a duplicate" do
    register "ExpoPushToken[shared]"
    assert_response :created
    first_id = response.parsed_body["id"]

    other = User.create!(email_address: "two@example.com", password: "password")
    register "ExpoPushToken[shared]", bearer_token: signed_in_token(other.email_address), platform: "android"

    assert_response :ok
    assert_equal first_id, response.parsed_body["id"]
    assert_equal 1, PushToken.where(token: "ExpoPushToken[shared]").count
    assert_equal other, PushToken.find(first_id).user
    assert_equal "android", PushToken.find(first_id).platform
  end

  test "a malformed token is 400" do
    [ "abc123", "ExponentPushToken[]", "https://example.com/push" ].each do |token|
      register token
      assert_response :bad_request
      assert_equal "bad_request", response.parsed_body["error"]["code"]
    end
  end

  test "a platform other than android or ios is 400" do
    register "ExponentPushToken[abc123]", platform: "toaster"

    assert_response :bad_request
    assert_not PushToken.exists?(token: "ExponentPushToken[abc123]")
  end

  test "removal works for the user's own token and is 404 for another user's" do
    register "ExponentPushToken[mine]"
    mine = response.parsed_body["id"]
    other = User.create!(email_address: "two@example.com", password: "password")
    theirs = other.push_tokens.create!(token: "ExponentPushToken[theirs]", platform: "ios", device_name: "Their phone")

    delete "/api/v1/push_tokens/#{theirs.id}", headers: bearer(@token)
    assert_response :not_found
    assert PushToken.exists?(theirs.id)

    delete "/api/v1/push_tokens/#{mine}", headers: bearer(@token)
    assert_response :no_content
    assert_not PushToken.exists?(mine)
  end

  test "registering needs a token" do
    post "/api/v1/push_tokens", params: { token: "ExponentPushToken[abc123]", platform: "ios" }, as: :json

    assert_response :unauthorized
  end

  private
    def signed_in_token(email_address)
      post "/api/v1/sessions", params: { email_address: email_address, password: "password" }, as: :json
      assert_response :ok
      response.parsed_body["token"]
    end

    def register(token, platform: "ios", device_name: "Test phone", bearer_token: @token)
      post "/api/v1/push_tokens", params: { token: token, platform: platform, device_name: device_name }, headers: bearer(bearer_token), as: :json
    end

    def bearer(token)
      { "Authorization" => "Bearer #{token}" }
    end
end
