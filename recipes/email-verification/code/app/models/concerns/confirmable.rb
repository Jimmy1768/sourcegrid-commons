module Confirmable
  extend ActiveSupport::Concern

  included do
    generates_token_for :email_confirmation, expires_in: 2.days do
      [ unconfirmed_email.presence || email_address, confirmed_at ].compact.join(":")
    end
  end

  def email_confirmation_token
    generate_token_for(:email_confirmation)
  end

  def confirmed?
    confirmed_at.present?
  end

  def confirm!
    if unconfirmed_email.present?
      update!(email_address: unconfirmed_email, unconfirmed_email: nil, confirmed_at: Time.current)
    else
      update!(confirmed_at: Time.current)
    end
  end

  def pending_reconfirmation?
    unconfirmed_email.present?
  end

  def send_confirmation_instructions!
    update!(last_email_sent_at: Time.current)
    EmailVerificationMailer.confirmation(self).deliver_later
  end

  def send_change_notice!
    EmailVerificationMailer.change_notice(self).deliver_later
  end
end
