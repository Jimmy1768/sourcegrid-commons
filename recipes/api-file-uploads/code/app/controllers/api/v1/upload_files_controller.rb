module Api
  module V1
    # The bytes of one of the User's own files:
    #
    #   GET /api/v1/uploads/:id/file
    #
    # Streamed from storage as an attachment, never shown inline, with the
    # content type Active Storage serves it as (a type a browser would run,
    # such as HTML or SVG, goes as application/octet-stream) and
    # X-Content-Type-Options: nosniff. It is its own controller because
    # streaming makes every action of a controller a live one. Another User's
    # upload is 404.
    class UploadFilesController < BaseController
      include ActiveStorage::Streaming

      def show
        blob = current_user.uploads.with_attached_file.find(params[:id]).file.blob
        response.headers["X-Content-Type-Options"] = "nosniff"
        send_blob_stream blob, disposition: :attachment
      end
    end
  end
end
