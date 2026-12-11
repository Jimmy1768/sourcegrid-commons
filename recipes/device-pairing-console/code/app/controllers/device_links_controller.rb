# Removes a phone from one of the signed-in person's Dependents, and revokes
# its credential by deleting its token.
#
#   DELETE /device_links/:id
#
# A phone of another person's Dependent is not found.
class DeviceLinksController < ApplicationController
  def destroy
    link = DeviceLink.where(dependent_id: Current.user.dependents.select(:id)).find(params.expect(:id))
    link.destroy!
    redirect_to dependent_devices_path(link.dependent_id), notice: "#{link.device_name} was removed.", status: :see_other
  end
end
