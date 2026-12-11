class User < ApplicationRecord
  has_secure_password
  has_many :sessions, dependent: :destroy
  has_many :user_dependents, dependent: :destroy
  has_many :dependents, through: :user_dependents

  # The credentials of the phones paired with this person's Dependents, one
  # for each phone and Dependent. Removing the person revokes them.
  has_many :api_tokens, dependent: :destroy

  normalizes :email_address, with: ->(e) { e.strip.downcase }
end
