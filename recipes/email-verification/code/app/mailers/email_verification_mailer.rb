class EmailVerificationMailer < ApplicationMailer
  def confirmation(user)
    @user = user
    mail subject: "Confirm your email address", to: user.unconfirmed_email.presence || user.email_address
  end

  def change_notice(user)
    @user = user
    mail subject: "Your email address change request", to: user.email_address
  end
end
