require "test_helper"

class StatusTest < ActionDispatch::IntegrationTest
  test "the status call answers 200 with status and version" do
    get "/api/v1/status"

    assert_response :ok
    assert_equal({ "status" => "ok", "version" => "v1" }, response.parsed_body)
  end
end
