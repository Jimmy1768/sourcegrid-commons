module Api
  module V1
    # A User's files.
    #
    #   POST   /api/v1/uploads       multipart, field "file"; 201 { id,
    #                                filename, content_type, byte_size }
    #   GET    /api/v1/uploads       the User's own, newest first, paged
    #   GET    /api/v1/uploads/:id   one of the User's own
    #   DELETE /api/v1/uploads/:id   deletes the row and the stored file; 204
    #
    # The bytes themselves come from GET /api/v1/uploads/:id/file, in
    # UploadFilesController. Another User's upload is 404 for every call.
    class UploadsController < BaseController
      include Paginatable

      DEFAULT_MAX_BYTES = 10_485_760

      def index
        render_page current_user.uploads.with_attached_file.order(created_at: :desc, id: :desc), &:as_api_json
      end

      def show
        render json: own_upload.as_api_json
      end

      # The content type is not read from the request: Active Storage
      # identifies it from the bytes, then the file's name.
      def create
        file = params[:file]
        unless file.is_a?(ActionDispatch::Http::UploadedFile)
          return render_error :bad_request, "bad_request", "Missing parameter: file"
        end
        if file.size > max_bytes
          return render_error :content_too_large, "payload_too_large", "The file is larger than #{max_bytes} bytes"
        end

        upload = current_user.uploads.create!(file: { io: file.tempfile, filename: file.original_filename })
        render json: upload.as_api_json, status: :created
      end

      def destroy
        upload = own_upload
        upload.file.purge
        upload.destroy!
        head :no_content
      end

      private
        def own_upload
          current_user.uploads.with_attached_file.find(params[:id])
        end

        # UPLOAD_MAX_BYTES, when it is a positive number; 10 MiB otherwise.
        def max_bytes
          named = ENV["UPLOAD_MAX_BYTES"].to_i
          named.positive? ? named : DEFAULT_MAX_BYTES
        end
    end
  end
end
