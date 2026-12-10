require "test_helper"

class DevicePairingTest < ActionDispatch::IntegrationTest
  setup do
    @user = users(:one)
    @ana = dependents(:ana)
    @ben = dependents(:ben)
    @token = signed_in_token
  end

  test "a signed-in user gets a code for their Dependent, and 404 for another's" do
    post "/api/v1/dependents/#{@ana.id}/pairing_codes", headers: bearer(@token)

    assert_response :created
    assert_match(/\A[0-9a-f]{32}\z/, response.parsed_body["code"])
    assert_predicate response.parsed_body["expires_at"], :present?

    stranger = User.create!(email_address: "two@example.com", password: "password")
    theirs = Dependent.create!(name: "Cat Lee")
    stranger.user_dependents.create!(dependent: theirs)

    post "/api/v1/dependents/#{theirs.id}/pairing_codes", headers: bearer(@token)
    assert_response :not_found
    assert_equal "not_found", response.parsed_body["error"]["code"]
  end

  test "only the code's digest is stored" do
    code = pairing_code_for(@ana)
    record = PairingCode.last

    assert_equal PairingCode.digest(code), record.code_digest
    refute_includes record.attributes.values.map(&:to_s), code
  end

  test "a good redeem returns the three fields, and the credential works as a bearer token" do
    redeem pairing_code_for(@ana)

    assert_response :ok
    body = response.parsed_body
    assert_equal %w[ credential dependent_id display_name ], body.keys.sort
    assert_equal @ana.id, body["dependent_id"]
    assert_equal @ana.name, body["display_name"]

    get "/api/v1/me", headers: bearer(body["credential"])
    assert_response :ok
    assert_equal @user.id, response.parsed_body["user"]["id"]
  end

  test "the same code redeemed twice gives 200 then 404" do
    code = pairing_code_for(@ana)

    redeem code
    assert_response :ok
    redeem code
    assert_response :not_found
  end

  test "an expired code gives 404" do
    code = pairing_code_for(@ana)

    travel PairingCode::LIFETIME + 1.second do
      redeem code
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
  end

  test "a code with surrounding whitespace and capitals works" do
    redeem "  #{pairing_code_for(@ana).upcase}\n"

    assert_response :ok
  end

  test "a device that redeems codes for two Dependents holds two credentials" do
    redeem pairing_code_for(@ana), device_name: "Kitchen tablet"
    for_ana = response.parsed_body
    redeem pairing_code_for(@ben), device_name: "Kitchen tablet"
    for_ben = response.parsed_body

    assert_not_equal for_ana["credential"], for_ben["credential"]
    assert_equal [ @ana.id, @ben.id ], [ for_ana["dependent_id"], for_ben["dependent_id"] ]
    [ for_ana, for_ben ].each do |body|
      get "/api/v1/me", headers: bearer(body["credential"])
      assert_response :ok
    end
  end

  test "the list shows the devices and never a credential" do
    redeem pairing_code_for(@ana), device_name: "Hall phone", platform: "android"
    credential = response.parsed_body["credential"]

    get "/api/v1/dependents/#{@ana.id}/device_links", headers: bearer(@token)

    assert_response :ok
    links = response.parsed_body["device_links"]
    assert_equal [ "Hall phone" ], links.map { |link| link["device_name"] }
    assert_equal %w[ created_at device_name id last_used_at platform ], links.first.keys.sort
    assert_not_includes response.body, credential
    assert_not_includes response.body, ApiToken.digest(credential)
  end

  test "removing a device revokes its credential and leaves the others" do
    redeem pairing_code_for(@ana), device_name: "Old phone"
    removed = response.parsed_body["credential"]
    redeem pairing_code_for(@ana), device_name: "New phone"
    kept = response.parsed_body["credential"]
    old_link = DeviceLink.find_by!(device_name: "Old phone")

    delete "/api/v1/device_links/#{old_link.id}", headers: bearer(@token)
    assert_response :no_content

    get "/api/v1/me", headers: bearer(removed)
    assert_response :unauthorized
    get "/api/v1/me", headers: bearer(kept)
    assert_response :ok
  end

  test "another user's device link is 404 to list and to remove" do
    redeem pairing_code_for(@ana)
    link = DeviceLink.last
    User.create!(email_address: "two@example.com", password: "password")
    stranger = signed_in_token(email_address: "two@example.com")

    get "/api/v1/dependents/#{@ana.id}/device_links", headers: bearer(stranger)
    assert_response :not_found
    delete "/api/v1/device_links/#{link.id}", headers: bearer(stranger)
    assert_response :not_found
    assert DeviceLink.exists?(link.id)
  end

  test "GET /api/v1/dependents lists the user's own Dependents" do
    get "/api/v1/dependents", headers: bearer(@token)

    assert_response :ok
    assert_equal [ @ana.id, @ben.id ].sort, response.parsed_body["dependents"].map { |dependent| dependent["id"] }.sort
  end

  test "a platform other than android or ios is refused and leaves the code good" do
    code = pairing_code_for(@ana)

    redeem code, platform: "toaster"
    assert_response :bad_request
    redeem code
    assert_response :ok
  end

  private
    def signed_in_token(email_address: @user.email_address)
      post "/api/v1/sessions", params: { email_address: email_address, password: "password" }, as: :json
      assert_response :ok
      response.parsed_body["token"]
    end

    def pairing_code_for(dependent)
      post "/api/v1/dependents/#{dependent.id}/pairing_codes", headers: bearer(@token)
      assert_response :created
      response.parsed_body["code"]
    end

    def redeem(code, device_name: "Test phone", platform: "ios")
      post "/api/v1/device_links", params: { code: code, device_name: device_name, platform: platform }, as: :json
    end

    def bearer(token)
      { "Authorization" => "Bearer #{token}" }
    end
end
