@api
Feature: API Performance with Delay Parameter
  As an API consumer
  I want to verify that the API responds within acceptable time limits
  So that I can ensure performance requirements are met

  Scenario Outline: API response time with delay parameter
    When I send a GET request to "/products?delay=<delay>" and measure response time
    Then the response status code should be <expectedStatus>
    And the response time should be less than or equal to 1000 milliseconds

    Examples:
      | delay | expectedStatus |
      | 0     | 200            |
      | 5000  | 200            |
      | 6000  | 400            |
