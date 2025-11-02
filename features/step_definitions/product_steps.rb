Given('a product named {string} priced at {int}') do |name, price|
  @product = { name: name, price: price }
end

When('I view the product') do
  @info = "#{@product[:name]} costs $#{@product[:price]}"
end

Then('the displayed product info should be {string}') do |expected|
  raise "Expected '#{expected}', but got '#{@info}'" unless @info == expected
end
