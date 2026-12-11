# A one-time code for one of the signed-in person's Dependents, shown once on
# the devices page, as a QR to scan with the phone and as text beneath it.
#
#   POST /dependents/:dependent_id/pairing_codes
#
# The server keeps only the code's digest. It is good once and for ten
# minutes. Another person's Dependent is not found.
class PairingCodesController < ApplicationController
  def create
    @dependent = Current.user.dependents.find(params.expect(:dependent_id))
    @pairing_code, @code = PairingCode.issue(user: Current.user, dependent: @dependent)
    @device_links = @dependent.device_links.includes(:api_token).order(:created_at, :id)
    render "devices/index"
  end
end
