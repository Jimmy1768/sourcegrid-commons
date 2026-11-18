class EmailVerificationsController < ApplicationController
  allow_unauthenticated_access only: %i[ show ]
  allow_unconfirmed_access only: %i[ pending show create ]
  rate_limit to: 10, within: 3.minutes, only: :create, store: ActiveSupport::Cache::MemoryStore.new, with: -> { redirect_to pending_email_verification_path, alert: "Try again later." }

  def pending
    @user = Current.user
  end

  def show
    user = User.find_by_token_for!(:email_confirmation, params[:token])
    user.confirm!
    redirect_to after_confirmation_url, notice: "Email address confirmed."
  rescue ActiveSupport::MessageVerifier::InvalidSignature, ActiveRecord::RecordNotFound
    redirect_to new_session_path, alert: "Email confirmation link is invalid or has expired."
  end

  def create
    @user = Current.user

    if @user.confirmed? && !@user.pending_reconfirmation?
      redirect_to root_path, alert: "Email address is already confirmed."
    else
      @user.send_confirmation_instructions!
      redirect_to pending_email_verification_path, notice: "We sent another confirmation link to #{@user.unconfirmed_email.presence || @user.email_address}."
    end
  end

  private

  def after_confirmation_url
    authenticated? ? root_path : new_session_path
  end
end
