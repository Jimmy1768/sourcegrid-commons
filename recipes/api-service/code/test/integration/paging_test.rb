require "test_helper"

# The paging every list call shares, proved through the base's own list call,
# Api::V1::ItemsController, and its 250 sample items. The test reaches that
# list through a route of its own, opened with allow_unauthenticated_access, so
# it holds whether or not a feature makes /api/v1/items need a token.
class OpenItemsController < Api::V1::ItemsController
  allow_unauthenticated_access
end

class PagingTest < ActionDispatch::IntegrationTest
  test "a list answers one page with its page count" do
    body = get_items(page: 2, size: 30)

    assert_equal (31..60).to_a, body["items"].map { |item| item["id"] }
    assert_equal 2, body["page"]
    assert_equal 30, body["size"]
    assert_equal 250, body["total"]
    assert_equal 9, body["pages"]
  end

  test "a page past the last answers with no items" do
    body = get_items(page: 10, size: 30)

    assert_equal [], body["items"]
    assert_equal 10, body["page"]
    assert_equal 9, body["pages"]
  end

  test "a size above the ceiling is held to it" do
    body = get_items(size: 1000)

    assert_equal 100, body["size"]
    assert_equal (1..100).to_a, body["items"].map { |item| item["id"] }
    assert_equal 3, body["pages"]
  end

  private
    # The answer's body. with_routing ends the request's session when its block
    # ends, so the answer is read inside it.
    def get_items(**params)
      body = nil
      with_routing do |routes|
        routes.draw { get "open_items", to: "open_items#index" }
        get "/open_items", params: params
        assert_response :ok
        body = response.parsed_body
      end
      body
    end
end
