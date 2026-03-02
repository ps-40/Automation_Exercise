@api
Feature: Get All Products
  As an API consumer
  I want to retrieve a list of all products
  So that I can view available product information

  Scenario: Successfully retrieve all products
    When I send a GET request to "/products"
    Then the response status code should be 200
    And the response should contain a list of products
    And I print the titles of products with odd IDs
