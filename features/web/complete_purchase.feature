@web
Feature: Complete Purchase Flow
  As a standard user
  I want to add items to my cart and complete a purchase
  So that I can buy products from the store

  Scenario: Standard user completes a full purchase
    Given I am on the SauceDemo login page
    When I log in as "standard_user" with password "secret_sauce"
    Then I should be on the inventory page
    When I add all items to the cart
    And I go to the shopping cart
    Then I should see 6 items in the cart
    When I remove the 3rd item from the cart
    Then I should see 5 items in the cart
    When I proceed to checkout
    And I fill in checkout information with first name "John" last name "Doe" and postal code "12345"
    And I continue to the checkout overview
    Then I should see 5 items in the checkout overview
    When I finish the purchase
    Then I should see the order confirmation message
