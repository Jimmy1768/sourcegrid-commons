class CreatePairingCodes < ActiveRecord::Migration[8.1]
  def change
    create_table :pairing_codes do |t|
      t.references :dependent, null: false, foreign_key: { on_delete: :cascade }
      # The User who asked for the code; the credential a redeem makes is theirs.
      t.references :user, null: false, foreign_key: { on_delete: :cascade }
      # The SHA-256 digest of the code, never the code itself.
      t.string :code_digest, null: false
      t.datetime :expires_at, null: false
      t.datetime :used_at

      t.timestamps
    end
    add_index :pairing_codes, :code_digest, unique: true
  end
end
