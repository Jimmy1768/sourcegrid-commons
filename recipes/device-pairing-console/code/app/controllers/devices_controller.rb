# The page of one of the signed-in person's Dependents' phones: a "Pair a
# phone" button and the phones paired, each with a remove button.
#
#   GET /dependents/:dependent_id/devices
#
# Another person's Dependent is not found.
class DevicesController < ApplicationController
  def index
    @dependent = Current.user.dependents.find(params.expect(:dependent_id))
    @device_links = @dependent.device_links.includes(:api_token).order(:created_at, :id)
  end
end
