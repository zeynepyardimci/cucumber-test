Feature: Scale Management
  As an authenticated user, I want to manage scales.

  Background:
    Given the database is clean
    And I am authenticated as a user

  Scenario: Create a scale successfully
    When I send a POST request to "/api/v1/scales" with the following JSON:
      """
      {
        "scale": {
          "name": "Likert 5-Point"
        }
      }
      """
    Then the response status should be "201 Created"
    And the response JSON should include a "name" with the value "Likert 5-Point"

  Scenario: Fail to create a scale without a name
    When I send a POST request to "/api/v1/scales" with the following JSON:
      """
      {
        "scale": {}
      }
      """
    Then the response status should be "422 Unprocessable Entity"
    And the response JSON should include an error message for "name"

  Scenario: List all scales
    Given a scale exists with name: "Likert 5-Point"
    Given a scale exists with name: "Yes/No"
    When I send a GET request to "/api/v1/scales"
    Then the response status should be "200 OK"
    And the response JSON should be an array of size 2
    And the response body should contain "Yes/No"