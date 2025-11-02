Given('a package named {string} containing {int} products') do |name, count|
  @package = { name: name, count: count }
end

When('I open the package') do
  @content_message = "Package '#{@package[:name]}' contains #{@package[:count]} products."
end

Then('I should see the package content message {string}') do |expected|
  raise "Expected '#{expected}', but got '#{@content_message}'" unless @content_message == expected
end
