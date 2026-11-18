# Records the app needs in order to run. Safe to run again: nothing is made
# twice.
#
# The test logins, in development only. README.md lists them for the person.
# Change both before anyone else uses the app.
if Rails.env.development?
  person = User.find_or_initialize_by(email_address: "person@example.com")
  person.password = "test-login"
  person.confirmed_at ||= Time.current
  person.save!

  User.find_or_create_by!(email_address: "unconfirmed@example.com") do |user|
    user.password = "test-login"
  end
end
