@web
Feature: Problem User Partial Purchase
  As a problem user
  I want to attempt to add a specific item to my cart
  So that I can verify cart functionality despite known issues

  Scenario: Problem user adds a specific item to cart from item page
    Given I am on the SauceDemo login page
    When I log in as "problem_user" with password "secret_sauce"
    Then I should be on the inventory page
    When I click on the "Sauce Labs Backpack" product
    Then I should be on the item detail page for "Sauce Labs Backpack"
    When I add the item to the cart from the item page
    And I go to the shopping cart
    Then I should see "Sauce Labs Backpack" in the cart
