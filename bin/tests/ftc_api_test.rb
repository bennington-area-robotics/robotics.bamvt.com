require 'minitest/autorun'
require 'tmpdir'
require_relative '../lib/ftc_api'

class FtcApiTest < Minitest::Test
  def data(date, name: 'Café Bots', lat: 42.5)
    { 'season' => '2026-2027', 'retrieved' => date, 'teams' => [{ 'number' => 1, 'name' => name, 'lat' => lat }] }
  end

  def write(*versions)
    Dir.mktmpdir do |dir|
      path = File.join(dir, 'ftc_teams', '2026-2027.json')
      versions.each { |version| FtcApi.write_data(path, version) }
      JSON.parse(File.read(path, encoding: 'UTF-8'))
    end
  end

  def test_unchanged_data_keeps_its_date
    assert_equal data('2026-12-29'), write(data('2026-12-29'), data('2026-12-30'))
  end

  def test_changed_data_gets_the_new_date
    changed = data('2026-12-30', name: 'Tea Bots')
    assert_equal changed, write(data('2026-12-29'), changed)
  end

  def test_first_write_creates_the_file
    assert_equal data('2026-12-29'), write(data('2026-12-29'))
  end
end
