# One file a User sent. The bytes are kept by Active Storage, on the service
# config/storage.yml names; this row says whose they are. Its content type is
# the one Active Storage recorded from the bytes and the file's name, never
# the type the client declared.
class Upload < ApplicationRecord
  belongs_to :user
  has_one_attached :file

  validates :file, presence: true

  # What the API tells the User about the file.
  def as_api_json
    {
      id: id,
      filename: file.filename.to_s,
      content_type: file.content_type,
      byte_size: file.byte_size
    }
  end
end
