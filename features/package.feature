Feature: Package Management
  As an admin, I want to manage product packages.

  Background:
    Given the database is clean
    And I am authenticated as an admin

  Scenario: Create a package successfully
    When I send a POST request to "/api/v1/packages" with the following JSON:
      """
      {
        "package": {
          "name": "Starter Kit",
          "description": "All the basics you need."
        }
      }
      """
    Then the response status should be "201 Created"
    And the response JSON should include a "name" with the value "Starter Kit"

  Scenario: List all packages
    Given a package exists with name: "Starter Kit"
    Given a package exists with name: "Pro Kit"
    When I send a GET request to "/api/v1/packages"
    Then the response status should be "200 OK"
    And the response JSON should be an array of size 2

  Scenario: Delete a package
    Given a package exists with name: "Obsolete Kit"
    When I send a DELETE request to "/api/v1/packages/1" (or the package's ID)
    Then the response status should be "204 No Content"
    When I send a GET request to "/api/v1/packages/1"
    Then the response status should be "404 Not Found"