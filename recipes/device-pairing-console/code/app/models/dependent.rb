# A person who does not sign in, acted for by the users linked to them: their
# caretakers. The phones paired to a Dependent hold a credential each, and
# its pairing codes are good once; removing the Dependent revokes the
# credentials with the links.
class Dependent < ApplicationRecord
  has_many :user_dependents, dependent: :destroy
  has_many :users, through: :user_dependents
  has_many :pairing_codes, dependent: :delete_all
  has_many :device_links, dependent: :destroy

  validates :name, presence: true
end
