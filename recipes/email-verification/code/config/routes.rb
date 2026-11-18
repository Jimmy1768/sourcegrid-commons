Rails.application.routes.draw do
  resource :session
  resources :passwords, param: :token

  resource :registration, only: %i[ new create ]

  get "email_verifications/pending", to: "email_verifications#pending", as: :pending_email_verification
  post "email_verifications", to: "email_verifications#create", as: :email_verifications
  get "email_verifications/:token", to: "email_verifications#show", as: :email_verification

  get "email-change/new", to: "email_changes#new", as: :new_email_change
  post "email-change", to: "email_changes#create", as: :email_changes

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Defines the root path route ("/")
  root "home#index"
end
