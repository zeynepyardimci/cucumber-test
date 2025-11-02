Feature: Project Management
  As an authenticated user, I want to manage my projects.

  Background:
    Given the database is clean
    And I am authenticated as a user

  Scenario: Create a project successfully
    When I send a POST request to "/api/v1/projects" with the following JSON:
      """
      {
        "project": {
          "name": "New Website Launch",
          "description": "The new marketing website.",
          "status": "planning"
        }
      }
      """
    Then the response status should be "201 Created"
    And the response JSON should include a "name" with the value "New Website Launch"
    And the response JSON should include a "status" with the value "planning"

  Scenario: Fail to create a project without a name
    When I send a POST request to "/api/v1/projects" with the following JSON:
      """
      {
        "project": {
          "description": "This project has no name.",
          "status": "planning"
        }
      }
      """
    Then the response status should be "422 Unprocessable Entity"
    And the response JSON should include an error message for "name"

  Scenario: List all projects
    Given a project exists with name: "Project Alpha" and status: "active"
    And a project exists with name: "Project Beta" and status: "completed"
    When I send a GET request to "/api/v1/projects"
    Then the response status should be "200 OK"
    And the response JSON should be an array of size 2
    And the response body should contain "Project Alpha"