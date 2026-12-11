Rails.application.routes.draw do
  resource :session
  resources :passwords, param: :token
  resources :dependents, except: :destroy do
    resources :caretakers, only: :create
    delete :leave, on: :member

    # Device pairing: the page of a Dependent's phones, and a one-time code.
    resources :devices, only: :index
    resources :pairing_codes, only: :create
  end
  resources :device_links, only: :destroy

  # The redeem a phone calls, with no sign-in, as the server half answers it.
  namespace :api do
    namespace :v1 do
      resources :device_links, only: :create
    end
  end
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker

  # Defines the root path route ("/")
  root "home#index"
end
