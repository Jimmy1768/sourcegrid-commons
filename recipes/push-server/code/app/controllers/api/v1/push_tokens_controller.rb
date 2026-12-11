module Api
  module V1
    # A phone's push address, registered by the User signed in on it.
    #
    #   POST   /api/v1/push_tokens       { token, platform, device_name };
    #                                     201 when made, 200 when moved or
    #                                     updated: { id, platform, device_name }
    #   DELETE /api/v1/push_tokens/:id   the User's own only; 204
    #
    # A token not of the form ExponentPushToken[...] or ExpoPushToken[...], and
    # a platform other than android or ios, answer 400.
    class PushTokensController < BaseController
      def create
        unless params[:token].to_s.match?(PushToken::FORMAT)
          return render_error :bad_request, "bad_request", "token must be an Expo push token"
        end
        unless PushToken::PLATFORMS.include?(params[:platform].to_s)
          return render_error :bad_request, "bad_request", "platform must be one of: #{PushToken::PLATFORMS.join(', ')}"
        end

        record, created = PushToken.register(user: current_user, token: params[:token], platform: params[:platform], device_name: params[:device_name])
        render json: record.as_api_json, status: created ? :created : :ok
      end

      def destroy
        current_user.push_tokens.find(params[:id]).destroy!
        head :no_content
      end
    end
  end
end
