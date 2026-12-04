require "test_helper"

class ApiSignInTest < ActionDispatch::IntegrationTest
  setup { @user = users(:one) }

  test "the right password returns a token" do
    sign_in password: "password"

    assert_response :ok
    assert_predicate response.parsed_body["token"], :present?
    assert_equal @user.email_address, response.parsed_body["user"]["email_address"]
  end

  test "a wrong password returns 401 in the error shape" do
    sign_in password: "not-the-password"

    assert_response :unauthorized
    body = response.parsed_body
    assert_equal [ "error" ], body.keys
    assert_equal [ "code", "message" ], body["error"].keys
    assert_equal "invalid_credentials", body["error"]["code"]
  end

  test "the token returns the person from GET /api/v1/me" do
    token = signed_in_token

    get "/api/v1/me", headers: bearer(token)

    assert_response :ok
    assert_equal({ "id" => @user.id, "email_address" => @user.email_address }, response.parsed_body["user"])
  end

  test "after signing out, the same token returns 401" do
    token = signed_in_token
    get "/api/v1/me", headers: bearer(token)
    assert_response :ok

    delete "/api/v1/sessions", headers: bearer(token)
    assert_response :no_content

    get "/api/v1/me", headers: bearer(token)
    assert_response :unauthorized
    assert_equal "unauthorized", response.parsed_body["error"]["code"]
  end

  private
    def sign_in(password:)
      post "/api/v1/sessions", params: { email_address: @user.email_address, password: password }, as: :json
    end

    def signed_in_token
      sign_in password: "password"
      assert_response :ok
      response.parsed_body["token"]
    end

    def bearer(token)
      { "Authorization" => "Bearer #{token}" }
    end
end
