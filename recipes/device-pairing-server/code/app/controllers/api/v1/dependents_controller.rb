module Api
  module V1
    # The signed-in person's own Dependents, so a console can choose one to
    # pair a device with.
    #
    #   GET /api/v1/dependents   { "dependents": [ { "id": 1, "name": "..." } ] }
    #
    # Making and changing Dependents is not this Recipe's: a person's app gets
    # them from linked-accounts or its own routes.
    class DependentsController < BaseController
      def index
        dependents = current_user.dependents.order(:name, :id)
        render json: { dependents: dependents.map { |dependent| { id: dependent.id, name: dependent.name } } }
      end
    end
  end
end
