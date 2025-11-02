Given('a survey titled {string} exists') do |title|
  @survey = { title: title }
end

When('I start the survey') do
  @survey_status = "Survey '#{@survey[:title]}' started."
end

Then('I should see survey status {string}') do |expected|
  raise "Expected '#{expected}', but got '#{@survey_status}'" unless @survey_status == expected
end
