Given('I have a greeter') do
  @greeter = 'Hello, world!'
end

When('I say hello') do
  @message = @greeter
end

Then('I should see {string}') do |expected|
  raise "Expected #{expected}, but got #{@message}" unless @message == expected
end
