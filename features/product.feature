Feature: Product Management
  As an admin, I want to manage the product catalog.

  Background:
    Given the database is clean
    And I am authenticated as an admin

  Scenario: Create a product successfully
    When I send a POST request to "/api/v1/products" with the following JSON:
      """
      {
        "product": {
          "name": "Super Widget",
          "description": "A widget that is super.",
          "price": 199.99,
          "stock_quantity": 100
        }
      }
      """
    Then the response status should be "201 Created"
    And the response JSON should include a "name" with the value "Super Widget"
    And the response JSON should include a "price" with the value 199.99

  Scenario: Fail to create a product without a name or price
    When I send a POST request to "/api/v1/products" with the following JSON:
      """
      {
        "product": {
          "description": "This product has no name or price."
        }
      }
      """
    Then the response status should be "422 Unprocessable Entity"
    And the response JSON should include an error message for "name"
    And the response JSON should include an error message for "price"

  Scenario: Get a specific product that does not exist
    When I send a GET request to "/api/v1/products/9999"
    Then the response status should be "404 Not Found"