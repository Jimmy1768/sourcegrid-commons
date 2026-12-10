# A one-time code that pairs one device with one Dependent. The code itself is
# 32 lowercase hexadecimal characters, shown once to the User who asked for it,
# who shows it to the phone, usually as a QR code drawn from the text. The
# server keeps only its SHA-256 digest, for whom it was made, by whom, and when
# it expires and was used. It is good once and for ten minutes.
class PairingCode < ApplicationRecord
  LIFETIME = 10.minutes
  FORMAT = /\A[0-9a-f]{32}\z/
  PLATFORMS = %w[ android ios ].freeze

  belongs_to :dependent
  belongs_to :user

  validates :code_digest, presence: true, uniqueness: true

  def self.digest(code)
    Digest::SHA256.hexdigest(code.to_s)
  end

  # Makes a code for the Dependent and returns the record and the code. This is
  # the only moment the code itself exists on the server.
  def self.issue(user:, dependent:)
    code = SecureRandom.hex(16)
    record = create!(user: user, dependent: dependent, code_digest: digest(code), expires_at: LIFETIME.from_now)
    [ record, code ]
  end

  # Redeems a code for a device: makes the device's credential, an ApiToken of
  # the User who asked for the code, and the DeviceLink that binds it to the
  # Dependent. Returns the link and the credential, or nil for a code that is
  # malformed, unknown, expired or used, without saying which. The code is
  # read trimmed and lowercased. Using it is atomic: of two redeems at once,
  # one claims the row and the other changes nothing and gets nil.
  def self.redeem(code, device_name:, platform:)
    code = code.to_s.strip.downcase
    return unless code.match?(FORMAT)

    record = find_by(code_digest: digest(code))
    return unless record

    redeemed = nil
    transaction do
      raise ActiveRecord::Rollback unless record.claim

      token_record, credential = ApiToken.issue(user: record.user, device_name: device_name)
      link = record.dependent.device_links.create!(api_token: token_record, device_name: token_record.device_name, platform: platform)
      redeemed = [ link, credential ]
    end
    redeemed
  end

  # Marks the code used if it is still unused and unexpired, in one
  # conditional update. True for the one call that changed the row.
  def claim
    now = Time.current
    self.class.where(id: id, used_at: nil).where(expires_at: now..).update_all(used_at: now, updated_at: now) == 1
  end
end
