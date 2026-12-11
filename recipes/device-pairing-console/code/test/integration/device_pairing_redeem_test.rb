require "test_helper"

# The redeem, as the phone half calls it: no sign-in, JSON in and out.
class DevicePairingRedeemTest < ActionDispatch::IntegrationTest
  setup do
    sign_in_as users(:one)
    @dependent = dependents(:ben)
    post dependent_pairing_codes_url(@dependent)
    @code = css_select("#pairing_code code").first.text
    sign_out
  end

  test "the shown code redeems for the three fields, and the credential is a token's" do
    redeem @code

    assert_response :ok
    body = response.parsed_body
    assert_equal %w[ credential dependent_id display_name ], body.keys.sort
    assert_equal [ @dependent.id, @dependent.name ], body.values_at("dependent_id", "display_name")
    assert_equal users(:one), ApiToken.authenticate(body["credential"]).user
  end

  test "the second redeem of a code is 404" do
    redeem @code
    assert_response :ok

    redeem @code
    assert_response :not_found
  end

  test "an expired code is 404" do
    travel PairingCode::LIFETIME + 1.second do
      redeem @code
      assert_response :not_found
    end
  end

  test "an unknown, a malformed and a blank code each give 404 with the identical body" do
    bodies = [ SecureRandom.hex(16), "not-a-code", "" ].map do |code|
      redeem code
      assert_response :not_found
      response.parsed_body
    end

    assert_equal 1, bodies.uniq.size
    assert_equal "not_found", bodies.first["error"]["code"]
  end

  test "a code with surrounding whitespace and capitals works" do
    redeem "  #{@code.upcase}\n"

    assert_response :ok
  end

  test "a platform other than android or ios is 400 and leaves the code good" do
    redeem @code, platform: "toaster"
    assert_response :bad_request

    redeem @code
    assert_response :ok
  end

  private
    def redeem(code, platform: "ios")
      post "/api/v1/device_links", params: { code: code, device_name: "Test phone", platform: platform }, as: :json
    end
end
