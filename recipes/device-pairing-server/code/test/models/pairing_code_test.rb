require "test_helper"

class PairingCodeTest < ActiveSupport::TestCase
  setup do
    @record, @code = PairingCode.issue(user: users(:one), dependent: dependents(:ana))
  end

  test "of two claims on one row, each from its own copy read before either, exactly one wins" do
    first = PairingCode.find(@record.id)
    second = PairingCode.find(@record.id)

    assert_equal [ true, false ], [ first.claim, second.claim ]
  end

  test "of two redeems of one code, exactly one makes a credential" do
    results = 2.times.map { PairingCode.redeem(@code, device_name: "Phone", platform: "ios") }

    assert_equal 1, results.compact.size
    assert_equal 1, DeviceLink.count
  end

  test "a redeem whose link cannot be made leaves the code unused and makes no credential" do
    assert_no_difference "ApiToken.count" do
      assert_raises(ActiveRecord::RecordInvalid) { PairingCode.redeem(@code, device_name: "Phone", platform: "toaster") }
    end

    assert_nil @record.reload.used_at
  end
end
