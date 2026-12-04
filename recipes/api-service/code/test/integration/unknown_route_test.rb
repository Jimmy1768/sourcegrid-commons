require "test_helper"

class UnknownRouteTest < ActionDispatch::IntegrationTest
  test "an unknown route answers 404 in the error shape" do
    get "/api/v1/no-such-call"

    assert_response :not_found
    assert_equal "application/json", response.media_type

    body = response.parsed_body
    assert_equal [ "error" ], body.keys
    assert_equal [ "code", "message" ], body["error"].keys
    assert_equal "not_found", body["error"]["code"]
    assert_predicate body["error"]["message"], :present?
  end
end
