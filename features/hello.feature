Feature: Hello feature
  Scenario: Say hello
    Given I have a greeter
    When I say hello
    Then I should see "Hello, world!"
