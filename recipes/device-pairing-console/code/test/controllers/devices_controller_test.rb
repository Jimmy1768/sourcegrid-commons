require "test_helper"

class DevicesControllerTest < ActionDispatch::IntegrationTest
  setup do
    sign_in_as users(:one)
    @dependent = dependents(:ben)
  end

  test "the page of an own Dependent shows the button and the paired phones" do
    pair(@dependent, device_name: "Hall phone")

    get dependent_devices_url(@dependent)

    assert_response :success
    assert_select "form[action=?] button, form[action=?] input[type=submit]", dependent_pairing_codes_path(@dependent), dependent_pairing_codes_path(@dependent)
    assert_select "#device_links li", text: /Hall phone \(ios\)/
  end

  test "another person's Dependent is 404 to the page and to a code" do
    theirs = dependents(:cat)

    get dependent_devices_url(theirs)
    assert_response :not_found

    assert_no_difference "PairingCode.count" do
      post dependent_pairing_codes_url(theirs)
    end
    assert_response :not_found
  end

  test "a code is shown as the QR rqrcode draws of it, and as text, and only its digest is kept" do
    post dependent_pairing_codes_url(@dependent)

    assert_response :success
    code = css_select("#pairing_code code").first.text
    assert_match(/\A[0-9a-f]{32}\z/, code)
    expected = RQRCode::QRCode.new(code).as_svg(use_path: true, viewbox: true)
    assert_equal Nokogiri::HTML5.fragment(expected).at_css("svg").to_html, css_select("#pairing_code .qr svg").first.to_html

    record = PairingCode.last
    assert_equal Digest::SHA256.hexdigest(code), record.code_digest
    assert_not_includes record.attributes.values.map(&:to_s), code
  end

  test "removing a phone deletes its link and its token, and another person's phone is 404" do
    link = pair(@dependent)
    token_id = link.api_token_id

    delete device_link_url(link)
    assert_redirected_to dependent_devices_url(@dependent)
    assert_not DeviceLink.exists?(link.id)
    assert_not ApiToken.exists?(token_id)

    theirs = pair(dependents(:cat))
    delete device_link_url(theirs)
    assert_response :not_found
    assert DeviceLink.exists?(theirs.id)
  end

  test "removing a Dependent revokes its phones' credentials" do
    link = pair(@dependent)

    @dependent.destroy!

    assert_not ApiToken.exists?(link.api_token_id)
  end

  private
    def pair(dependent, device_name: "Test phone")
      _record, code = PairingCode.issue(user: dependent.users.first, dependent: dependent)
      link, _credential = PairingCode.redeem(code, device_name: device_name, platform: "ios")
      link
    end
end
