Rails.application.routes.draw do
  # Everything the API answers lives under /api/v1. A new version is a new
  # namespace beside this one.
  namespace :api do
    namespace :v1 do
      get "status", to: "status#show"
      get "items", to: "items#index"

      # Sign in (POST) and sign out (DELETE), and the current person.
      resource :sessions, only: %i[create destroy]
      get "me", to: "me#show"

      # Device pairing: a signed-in person's Dependents, a one-time code for
      # one of them, the devices that hold each, and the redeem a phone calls
      # with no sign-in.
      resources :dependents, only: :index do
        resources :pairing_codes, only: :create
        resources :device_links, only: :index
      end
      resources :device_links, only: %i[create destroy]
    end
  end

  # /up, the path Rails' health checks and the production log silence expect,
  # answers with the status call. Rails' own health controller is left out: it
  # renders a page, and this base has no views.
  get "up", to: "api/v1/status#show"

  # Any other route answers in the API's one error shape, never a page.
  match "*unmatched", to: "application#route_not_found", via: :all
end
