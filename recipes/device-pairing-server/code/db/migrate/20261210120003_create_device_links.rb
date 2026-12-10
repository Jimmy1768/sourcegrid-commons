class CreateDeviceLinks < ActiveRecord::Migration[8.1]
  def change
    create_table :device_links do |t|
      t.references :dependent, null: false, foreign_key: { on_delete: :cascade }
      # The device's own credential. Revoking it, here or by signing out,
      # removes the link with it.
      t.references :api_token, null: false, foreign_key: { on_delete: :cascade }, index: { unique: true }
      t.string :device_name, null: false
      t.string :platform, null: false

      t.timestamps
    end
  end
end
