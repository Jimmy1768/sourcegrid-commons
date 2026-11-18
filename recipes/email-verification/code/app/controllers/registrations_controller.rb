class RegistrationsController < ApplicationController
  allow_unauthenticated_access only: %i[ new create ]
  allow_unconfirmed_access only: %i[ new create ]

  def new
    @user = User.new
  end

  def create
    @user = User.new(registration_params)

    if @user.save
      start_new_session_for @user
      @user.send_confirmation_instructions!
      redirect_to pending_email_verification_path, notice: "Confirm your email address. We sent a link to #{@user.email_address}."
    else
      render :new, status: :unprocessable_entity
    end
  end

  private

  def registration_params
    params.require(:user).permit(:email_address, :password)
  end
end
