# A person who does not sign in, acted for by the users linked to them: their
# caretakers. The devices paired to a Dependent hold a credential each; the
# pairing codes asked for it are good once.
class Dependent < ApplicationRecord
  has_many :user_dependents, dependent: :destroy
  has_many :users, through: :user_dependents
  has_many :pairing_codes, dependent: :delete_all
  has_many :device_links, dependent: :destroy

  validates :name, presence: true
end
