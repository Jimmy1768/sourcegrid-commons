class EmailChangesController < ApplicationController
  allow_unconfirmed_access only: %i[ new create ]

  def new
    @user = Current.user
  end

  def create
    @user = Current.user
    new_address = params[:email_address].to_s.strip.downcase

    if new_address.blank?
      flash.now[:alert] = "Enter an email address."
      render :new, status: :unprocessable_entity
    elsif new_address == @user.email_address
      flash.now[:alert] = "That is already your email address."
      render :new, status: :unprocessable_entity
    else
      old_address = @user.email_address
      @user.update!(unconfirmed_email: new_address)
      @user.send_change_notice!
      @user.send_confirmation_instructions!
      redirect_to pending_email_verification_path,
        notice: "We sent a confirmation link to #{@user.unconfirmed_email}. Your old address #{old_address} still works until the new one is confirmed."
    end
  end
end
