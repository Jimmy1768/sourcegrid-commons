require "test_helper"

class PushNotifierTest < ActiveSupport::TestCase
  # Records each request and answers as Expo's push service does: one ticket
  # for each message, in order. A test names the addresses to answer with an
  # error, or makes every request fail.
  class FakeTransport
    attr_reader :requests

    def initialize(errors: {}, fail_with: nil)
      @requests = []
      @errors = errors
      @fail_with = fail_with
    end

    def post(url, messages)
      @requests << { url: url, messages: messages }
      raise @fail_with if @fail_with

      { "data" => messages.map { |message| ticket_for(message[:to]) } }
    end

    private
      def ticket_for(address)
        if (error = @errors[address])
          { "status" => "error", "message" => "#{address} failed", "details" => { "error" => error } }
        else
          { "status" => "ok", "id" => "ticket-#{address}" }
        end
      end
  end

  setup { @user = users(:one) }

  test "one request carries the title, body and data to each of the user's tokens" do
    tokens = add_tokens(2)
    transport = FakeTransport.new

    result = PushNotifier.deliver(@user, title: "Hello", body: "A message", data: { "screen" => "home" }, transport: transport)

    assert_equal 1, transport.requests.size
    request = transport.requests.first
    assert_equal PushNotifier::URL, request[:url]
    assert_equal tokens.map(&:token), request[:messages].map { |message| message[:to] }
    assert request[:messages].all? { |message| message.values_at(:title, :body, :data) == [ "Hello", "A message", { "screen" => "home" } ] }
    assert_equal 2, result.tickets.size
    assert_empty result.failures
  end

  test "250 tokens go in three requests of at most 100 messages" do
    add_tokens(250)
    transport = FakeTransport.new

    PushNotifier.deliver(@user, title: "Hello", body: "A message", transport: transport)

    assert_equal [ 100, 100, 50 ], transport.requests.map { |request| request[:messages].size }
  end

  test "DeviceNotRegistered removes exactly that token, and other errors are returned" do
    gone, broken, fine = add_tokens(3)
    transport = FakeTransport.new(errors: { gone.token => "DeviceNotRegistered", broken.token => "MessageTooBig" })

    result = PushNotifier.deliver(@user, title: "Hello", body: "A message", transport: transport)

    assert_not PushToken.exists?(gone.id)
    assert PushToken.exists?(broken.id)
    assert PushToken.exists?(fine.id)
    assert_equal [ gone.id ], result.removed
    assert_equal [ broken.id ], result.errors.map { |error| error[:push_token_id] }
  end

  test "a transport failure is returned and keeps every token" do
    tokens = add_tokens(2)

    result = PushNotifier.deliver(@user, title: "Hello", body: "A message", transport: FakeTransport.new(fail_with: "connection refused"))

    assert_equal [ "connection refused" ], result.failures
    assert_equal tokens.map(&:id).sort, PushToken.where(user: @user).pluck(:id).sort
  end

  test "a user with no token sends nothing" do
    transport = FakeTransport.new

    PushNotifier.deliver(@user, title: "Hello", body: "A message", transport: transport)

    assert_empty transport.requests
  end

  test "EXPO_PUSH_URL names another endpoint" do
    add_tokens(1)
    transport = FakeTransport.new
    previous = ENV["EXPO_PUSH_URL"]
    ENV["EXPO_PUSH_URL"] = "http://push.test/send"

    PushNotifier.deliver(@user, title: "Hello", body: "A message", transport: transport)

    assert_equal "http://push.test/send", transport.requests.first[:url]
  ensure
    ENV["EXPO_PUSH_URL"] = previous
  end

  private
    def add_tokens(count)
      Array.new(count) do |index|
        @user.push_tokens.create!(token: "ExponentPushToken[#{index}-#{SecureRandom.hex(4)}]", platform: "ios", device_name: "Phone #{index}")
      end
    end
end
