Given('a scale with range {int} to {int}') do |min, max|
  @scale = { min: min, max: max }
end

When('I select a value {int}') do |value|
  @selected_value = value
end

Then('the selected value should be within range') do
  unless @selected_value.between?(@scale[:min], @scale[:max])
    raise "Selected value #{@selected_value} is out of range #{@scale[:min]}–#{@scale[:max]}"
  end
end
