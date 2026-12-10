# A device paired with a Dependent: its name, its platform, and the credential
# it holds, an ApiToken of the User who asked for the code. One credential per
# device and Dependent, so a device paired with two Dependents holds two, and
# a call needs no header to say which Dependent it means.
#
# Removing the link revokes the credential: its ApiToken row is deleted, so the
# same credential then gets a 401. Revoking the token another way, by signing
# out with it, removes the link with it in the database.
class DeviceLink < ApplicationRecord
  belongs_to :dependent
  belongs_to :api_token

  validates :device_name, presence: true
  validates :platform, inclusion: { in: PairingCode::PLATFORMS }

  after_destroy :revoke_credential

  # What the API tells a User about a device. Never the credential or its
  # digest.
  def as_api_json
    {
      id: id,
      device_name: device_name,
      platform: platform,
      created_at: created_at,
      last_used_at: api_token.last_used_at
    }
  end

  private
    def revoke_credential
      ApiToken.where(id: api_token_id).delete_all
    end
end
