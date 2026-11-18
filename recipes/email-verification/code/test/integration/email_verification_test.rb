require "test_helper"

class EmailVerificationTest < ActionDispatch::IntegrationTest
  test "a sign-up makes an unconfirmed account and sends one mail" do
    assert_emails 1 do
      post registration_url, params: { user: { email_address: "new@example.com", password: "password" } }
    end

    assert_redirected_to pending_email_verification_path

    user = User.find_by!(email_address: "new@example.com")
    assert_not user.confirmed?
  end

  test "an unconfirmed account is held at the check-your-email page" do
    user = User.create!(email_address: "unconfirmed@example.com", password: "password", confirmed_at: nil)
    sign_in_as user

    get root_url
    assert_redirected_to pending_email_verification_path

    get new_registration_url
    assert_response :success
  end

  test "the confirmation link confirms the address and opens the app" do
    user = User.create!(email_address: "confirming@example.com", password: "password", confirmed_at: nil)
    sign_in_as user

    get email_verification_path(user.email_confirmation_token)
    assert_redirected_to root_path

    user.reload
    assert user.confirmed?

    get root_url
    assert_response :success
  end

  test "an expired or altered link changes nothing and says so" do
    user = User.create!(email_address: "expired@example.com", password: "password", confirmed_at: nil)
    sign_in_as user

    bad_token = user.email_confirmation_token + "x"
    get email_verification_path(bad_token)
    assert_redirected_to new_session_path
    assert_equal "Email confirmation link is invalid or has expired.", flash[:alert]
    assert_not user.reload.confirmed?

    good_token = user.email_confirmation_token
    travel 3.days + 1.second do
      get email_verification_path(good_token)
    end
    assert_redirected_to new_session_path
    assert_equal "Email confirmation link is invalid or has expired.", flash[:alert]
    assert_not user.reload.confirmed?
  end

  test "a second use of a confirmation link changes nothing and says so" do
    user = User.create!(email_address: "twice@example.com", password: "password", confirmed_at: nil)
    sign_in_as user

    token = user.email_confirmation_token
    get email_verification_path(token)
    assert_redirected_to root_path

    confirmed_at = user.reload.confirmed_at
    confirmed_email = user.email_address

    get email_verification_path(token)
    assert_redirected_to new_session_path
    assert_equal "Email confirmation link is invalid or has expired.", flash[:alert]

    user.reload
    assert_equal confirmed_at, user.confirmed_at
    assert_equal confirmed_email, user.email_address
  end

  test "a change of address keeps the old one working until the new one is confirmed" do
    user = users(:one)
    old_address = user.email_address
    new_address = "changed@example.com"

    sign_in_as user
    post email_changes_url, params: { email_address: new_address }
    assert_redirected_to pending_email_verification_path

    user.reload
    assert_equal old_address, user.email_address
    assert_equal new_address, user.unconfirmed_email

    sign_out
    post session_url, params: { email_address: old_address, password: "password" }
    assert_redirected_to root_path

    sign_out
    sign_in_as user.reload
    get email_verification_path(user.email_confirmation_token)
    assert_redirected_to root_path

    user.reload
    assert_equal new_address, user.email_address
    assert_nil user.unconfirmed_email
  end

  test "a resend is refused once sign-in's own limit is reached" do
    user = User.create!(email_address: "resend@example.com", password: "password", confirmed_at: nil)
    sign_in_as user

    assert_emails 1 do
      post email_verifications_url
    end
    assert_redirected_to pending_email_verification_path

    9.times do
      post email_verifications_url
    end

    post email_verifications_url
    assert_redirected_to pending_email_verification_path
    assert_equal "Try again later.", flash[:alert]
  end
end
