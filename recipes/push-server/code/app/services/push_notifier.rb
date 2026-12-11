require "net/http"

# Sends a notification to every phone a User has registered, through Expo's
# push service, the one place this Recipe sends anything, at run time and only
# when the project's own code calls it:
#
#   PushNotifier.deliver(user, title: "...", body: "...", data: { ... })
#
# What is sent is each push address, the title, the body and the data. What
# goes in them is the project's to decide. The service answers one ticket for
# each message, in order. A ticket whose error is DeviceNotRegistered means
# the phone no longer takes pushes, so that address is deleted. Other errors
# come back in the result and are never raised. A request that fails as a
# whole comes back as a failure, and every address is kept.
#
# The request goes through a transport, an object with post(url, messages)
# that answers the service's parsed JSON or raises. The default sends with
# Net::HTTP; a test passes its own and opens no connection.
class PushNotifier
  URL = "https://exp.host/--/api/v2/push/send"
  BATCH_SIZE = 100

  Result = Data.define(:tickets, :errors, :removed, :failures)

  class HttpTransport
    def post(url, messages)
      uri = URI(url)
      response = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https", open_timeout: 5, read_timeout: 15) do |http|
        http.post(uri.request_uri, JSON.generate(messages), "Content-Type" => "application/json", "Accept" => "application/json")
      end
      raise "#{url} answered #{response.code}" unless response.is_a?(Net::HTTPSuccess)

      JSON.parse(response.body)
    end
  end

  def self.url
    ENV["EXPO_PUSH_URL"].presence || URL
  end

  def self.deliver(user, title:, body:, data: {}, transport: HttpTransport.new)
    tickets = []
    errors = []
    removed = []
    failures = []

    user.push_tokens.order(:id).each_slice(BATCH_SIZE) do |tokens|
      messages = tokens.map { |token| { to: token.token, title: title, body: body, data: data } }
      begin
        answer = transport.post(url, messages)
      rescue StandardError => error
        failures << error.message
        next
      end

      answer = {} unless answer.is_a?(Hash)
      Array(answer["data"]).zip(tokens).each do |ticket, token|
        next unless ticket && token

        if ticket["status"] == "ok"
          tickets << ticket["id"]
        elsif ticket.dig("details", "error") == "DeviceNotRegistered"
          removed << token.id
          token.destroy!
        else
          errors << { push_token_id: token.id, message: ticket["message"], error: ticket.dig("details", "error") }
        end
      end
      failures.concat(Array(answer["errors"]).map { |e| e["message"].to_s })
    end

    Result.new(tickets: tickets, errors: errors, removed: removed, failures: failures)
  end
end
