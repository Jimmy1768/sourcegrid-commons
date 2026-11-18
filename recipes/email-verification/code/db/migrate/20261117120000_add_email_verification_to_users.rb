class AddEmailVerificationToUsers < ActiveRecord::Migration[8.1]
  def change
    add_column :users, :confirmed_at, :datetime
    add_column :users, :unconfirmed_email, :string
    add_column :users, :last_email_sent_at, :datetime
  end
end
