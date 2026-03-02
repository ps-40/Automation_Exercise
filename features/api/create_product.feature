@api
Feature: Create a New Product
  As an API consumer
  I want to create a new product
  So that it is added to the product catalog

  Scenario: Successfully create a new product
    Given I have a new product payload with title "Automation Test Product" description "A test product created by automation" price 99.99 and brand "TestBrand"
    When I send a POST request to "/products/add" with the product payload
    Then the response status code should be 201
    And the response should contain title "Automation Test Product"
    And the response should contain description "A test product created by automation"
    And the response should contain price 99.99
    And the response should contain brand "TestBrand"
