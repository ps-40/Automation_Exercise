@api
Feature: Update a Product
  As an API consumer
  I want to update an existing product
  So that its information reflects the latest changes

  Scenario: Successfully update the 3rd product
    When I send a GET request to "/products/3"
    Then the response status code should be 200
    And I store the product data
    When I send a PUT request to "/products/3" with title "Updated Product Title"
    Then the response status code should be 200
    And the response should contain title "Updated Product Title"
    And the response should retain the original product data
