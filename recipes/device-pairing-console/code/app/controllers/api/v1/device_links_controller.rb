module Api
  module V1
    # The redeem a phone calls, with no sign-in, answered exactly as the server
    # half (device-pairing-server) answers it, so a phone built from
    # device-pairing pairs with this app unchanged:
    #
    #   POST /api/v1/device_links   { code, device_name, platform }
    #     200 { credential, dependent_id, display_name }
    #     404 for a code that is used, expired, unknown or malformed, alike
    #     400 for a platform other than android or ios
    #
    # It is an API controller: no session, no browser check, and no forgery
    # protection, which a phone has no form token for. Errors are in the
    # API's one error shape.
    class DeviceLinksController < ActionController::API
      # Ten redeems in 3 minutes from one address, as the server half limits it.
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

      private
        def render_error(status, code, message)
          render json: { error: { code: code, message: message } }, status: status
        end
    end
  end
end
