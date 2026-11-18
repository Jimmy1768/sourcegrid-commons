class ApplicationController < ActionController::Base
  include Authentication
  before_action :require_confirmed_address

  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern

  # Changes to the importmap will invalidate the etag for HTML responses
  stale_when_importmap_changes

  class << self
    def allow_unconfirmed_access(**options)
      skip_before_action :require_confirmed_address, **options
    end
  end

  private

  def require_confirmed_address
    return if !authenticated? || Current.user.confirmed?
    return if sign_in_page_open_to_unconfirmed_account?

    redirect_to pending_email_verification_path, alert: "Please confirm your email address before continuing."
  end

  def sign_in_page_open_to_unconfirmed_account?
    (controller_name == "sessions" && %w[new create destroy].include?(action_name)) ||
      controller_name == "passwords"
  end
end
