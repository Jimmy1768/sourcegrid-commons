module Api
  module V1
    # A one-time code for one of the signed-in person's Dependents.
    #
    #   POST /api/v1/dependents/:dependent_id/pairing_codes
    #     201 { "code": "<32 lowercase hexadecimal characters>", "expires_at": "..." }
    #
    # The code is shown once; the server keeps only its digest. It is good
    # once and for ten minutes. Another person's Dependent is 404.
    class PairingCodesController < BaseController
      def create
        dependent = current_user.dependents.find(params[:dependent_id])
        record, code = PairingCode.issue(user: current_user, dependent: dependent)
        render json: { code: code, expires_at: record.expires_at }, status: :created
      end
    end
  end
end
