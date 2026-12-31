# Shared client for the FIRST Tech Challenge Events API
# (https://ftc-events.firstinspires.org/services/API).
#
# Credentials come from FTC_API_USERNAME and FTC_API_TOKEN in the environment or
# in the repository's .env file (ignored by Git). The API is free for
# non-commercial use; pages that show its data must link back to the API page.
require 'fileutils'
require 'json'
require 'net/http'

module FtcApi
  BASE = 'https://ftc-api.firstinspires.org/v2.0'
  INFO_URL = 'https://ftc-events.firstinspires.org/services/API'

  def self.credentials
    env = {}
    dotenv = File.expand_path('../../.env', __dir__)
    if File.exist?(dotenv)
      File.foreach(dotenv) do |line|
        next if line.strip.empty? || line.lstrip.start_with?('#')

        key, value = line.split('=', 2)
        env[key.strip] = value.to_s.strip.delete_prefix('"').delete_suffix('"') if value
      end
    end
    user = ENV['FTC_API_USERNAME'] || env['FTC_API_USERNAME']
    token = ENV['FTC_API_TOKEN'] || env['FTC_API_TOKEN']
    if user.to_s.empty? || token.to_s.empty?
      abort "Set FTC_API_USERNAME and FTC_API_TOKEN in .env or the environment.\n" \
            "Register for a free token at #{INFO_URL}/register"
    end
    [user, token]
  end

  # Query parameters can come as a hash or as keywords:
  #   FtcApi.get('2026/teams', state: 'VT', page: 1)
  #   FtcApi.get('2026/teams', { eventCode: 'USVTBEQ' }, missing_ok: true)
  # With missing_ok, a 400 or 404 (an event code FIRST doesn't recognize, or a
  # listing it hasn't published) returns nil instead of stopping the script.
  def self.get(path, params = {}, missing_ok: false, **query)
    params = params.merge(query)
    user, token = credentials
    uri = URI("#{BASE}/#{path}")
    uri.query = URI.encode_www_form(params) unless params.empty?
    req = Net::HTTP::Get.new(uri, 'Accept' => 'application/json')
    req.basic_auth(user, token)
    res = Net::HTTP.start(uri.host, uri.port, use_ssl: true) { |http| http.request(req) }
    return nil if missing_ok && %w[400 404].include?(res.code)
    abort "FTC API #{uri.path} failed: #{res.code} #{res.message}" unless res.is_a?(Net::HTTPSuccess)
    JSON.parse(res.body)
  end

  # Eastern (standard) date.
  def self.today
    Time.now.getlocal('-05:00').strftime('%Y-%m-%d')
  end

  # Write a generated data file, leaving it alone when nothing but 'retrieved'
  # would change. 'retrieved' is therefore the date the data last changed, not the
  # date it was last checked, and a quiet night leaves nothing to review.
  def self.write_data(path, data)
    if File.exist?(path)
      previous = JSON.parse(File.read(path, encoding: 'UTF-8'))
      current = JSON.parse(JSON.generate(data))
      return if previous.except('retrieved') == current.except('retrieved')
    end
    FileUtils.mkdir_p(File.dirname(path))
    File.write(path, JSON.pretty_generate(data) + "\n")
  end

  # A team's town as FIRST lists it, tidied for display and grouping: drops a
  # repeated state ("East Greenwich RI"), keeps the first of joint towns
  # ("Northborough/Southborough"), and title-cases towns entered in capitals.
  def self.town(city, state)
    city = city.to_s.strip.squeeze(' ')
    city = city.sub(/,?\s+#{Regexp.escape(state.to_s)}\z/, '') unless state.to_s.empty?
    city = city.split('/').first.to_s.strip
    return city unless city == city.upcase

    city.split(/(\s+|-)/).map { |w| w.match?(/\A[A-Z]{2,}\z/) ? w.capitalize : w }.join
  end
end
