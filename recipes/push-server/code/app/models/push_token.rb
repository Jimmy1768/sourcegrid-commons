# The push address of one phone, held by the User signed in on it. The address
# is the one Expo's push service gave the app, ExponentPushToken[...] or
# ExpoPushToken[...]. An address is kept once: when another User signs in on
# the same phone and registers it, the row moves to them.
class PushToken < ApplicationRecord
  FORMAT = /\A(?:Exponent|Expo)PushToken\[[^\[\]\s]+\]\z/
  PLATFORMS = %w[ android ios ].freeze
  DEFAULT_DEVICE_NAME = "Unknown device"

  belongs_to :user

  validates :token, presence: true, uniqueness: true, format: { with: FORMAT }
  validates :platform, inclusion: { in: PLATFORMS }
  validates :device_name, presence: true

  # Registers the address for the User: makes the row, or moves the one that
  # holds it to this User and updates it. Returns the record and whether it
  # was made. The device_name is read as sign-in reads it: trimmed, cut to 100
  # characters, and "Unknown device" when blank.
  def self.register(user:, token:, platform:, device_name: nil)
    record = find_or_initialize_by(token: token.to_s)
    created = record.new_record?
    record.update!(
      user: user,
      platform: platform.to_s,
      device_name: device_name.to_s.strip.first(100).presence || DEFAULT_DEVICE_NAME,
      last_seen_at: Time.current
    )
    [ record, created ]
  end

  # What the API tells a client about an address. The address itself is the
  # client's own and is not answered back.
  def as_api_json
    { id: id, platform: platform, device_name: device_name }
  end
end
