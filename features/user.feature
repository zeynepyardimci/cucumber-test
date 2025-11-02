Feature: User Management
  As a client of the API, I want to manage user accounts.

  Background:
    # This step should be defined in your ruby steps to clear the DB
    Given the database is clean

  Scenario: User registers successfully with valid data
    When I send a POST request to "/api/v1/users" with the following JSON:
      """
      {
        "user": {
          "email": "test@example.com",
          "password": "password123",
          "password_confirmation": "password123"
        }
      }
      """
    Then the response status should be "201 Created"
    And the response JSON should include an "email" with the value "test@example.com"
    And the response JSON should include an "id"

  Scenario: User fails to register with an invalid email
    When I send a POST request to "/api/v1/users" with the following JSON:
      """
      {
        "user": {
          "email": "invalid-email",
          "password": "password123",
          "password_confirmation": "password123"
        }
      }
      """
    Then the response status should be "422 Unprocessable Entity"
    And the response JSON should include an error message for "email"

  Scenario: Get an existing user's details
    Given a user exists with email: "existing@example.com", password: "password123"
    And I am authenticated as "existing@example.com"
    When I send a GET request to "/api/v1/users/1" (or the user's ID)
    Then the response status should be "200 OK"
    And the response JSON should include an "email" with the value "existing@example.com"