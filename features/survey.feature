Feature: Survey Management
  As an authenticated user, I want to create, read, update, and delete surveys.

  Background:
    Given the database is clean
    And I am authenticated as a user

  Scenario: List all surveys when there are none
    When I send a GET request to "/api/v1/surveys"
    Then the response status should be "200 OK"
    And the response JSON should be an empty array

  Scenario: Create a survey with valid data
    When I send a POST request to "/api/v1/surveys" with the following JSON:
      """
      {
        "survey": {
          "title": "Customer Feedback Survey",
          "description": "Please let us know your thoughts."
        }
      }
      """
    Then the response status should be "201 Created"
    And the response JSON should include a "title" with the value "Customer Feedback Survey"

  Scenario: Fail to create a survey without a title
    When I send a POST request to "/api/v1/surveys" with the following JSON:
      """
      {
        "survey": {
          "description": "This survey has no title."
        }
      }
      """
    Then the response status should be "422 Unprocessable Entity"
    And the response JSON should include an error message for "title"

  Scenario: Get a specific survey
    Given a survey exists with title: "Test Survey"
    When I send a GET request to "/api/v1/surveys/1" (or the survey's ID)
    Then the response status should be "200 OK"
    And the response JSON should include a "title" with the value "Test Survey"