Given('there is a user named {string} with email {string}') do |name, email|
  @user = { name: name, email: email }
end

When('the user logs in') do
  @login_message = "#{@user[:name]} logged in successfully."
end

Then('I should see the message {string}') do |expected|
  raise "Expected '#{expected}', but got '#{@login_message}'" unless @login_message == expected
end
