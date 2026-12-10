module Api
  module V1
    # The devices paired with a Dependent: the redeem a phone calls, the list,
    # and removal.
    #
    #   POST   /api/v1/device_links                        no sign-in. Body
    #          { code, device_name, platform }; 200 { credential, dependent_id,
    #          display_name }, or 404 for any code that is not good
    #   GET    /api/v1/dependents/:dependent_id/device_links   the devices
    #   DELETE /api/v1/device_links/:id                    removes the device
    #          and revokes its credential; 204
    #
    # Only a signed-in person's own Dependents are reached; another person's
    # Dependent, and its devices, are 404.
    class DeviceLinksController < BaseController
      allow_unauthenticated_access only: :create

      # Ten redeems in 3 minutes from one address, as sign-in is limited.
      rate_limit to: 10, within: 3.minutes, only: :create, with: -> {
        render_error :too_many_requests, "rate_limited", "Too many pairing attempts. Try again later."
      }

      def create
        platform = params[:platform].to_s
        unless PairingCode::PLATFORMS.include?(platform)
          return render_error :bad_request, "bad_request", "platform must be one of: #{PairingCode::PLATFORMS.join(', ')}"
        end

        link, credential = PairingCode.redeem(params[:code], device_name: params[:device_name], platform: platform)
        # A used, expired, unknown or malformed code: one answer for all, so
        # nothing says which.
        return render_error :not_found, "not_found", "Not found" unless link

        render json: { credential: credential, dependent_id: link.dependent_id, display_name: link.dependent.name }
      end

      def index
        dependent = current_user.dependents.find(params[:dependent_id])
        links = dependent.device_links.includes(:api_token).order(:created_at, :id)
        render json: { device_links: links.map(&:as_api_json) }
      end

      def destroy
        own_links.find(params[:id]).destroy!
        head :no_content
      end

      private
        def own_links
          DeviceLink.where(dependent_id: current_user.dependents.select(:id))
        end
    end
  end
end
