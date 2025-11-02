Given('a project named {string} with description {string}') do |name, description|
  @project = { name: name, description: description }
end

When('I check the project details') do
  @details = "Project: #{@project[:name]} - #{@project[:description]}"
end

Then('I should see the project details as {string}') do |expected|
  raise "Expected '#{expected}', but got '#{@details}'" unless @details == expected
end
