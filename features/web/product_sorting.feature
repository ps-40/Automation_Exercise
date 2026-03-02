@web
Feature: Product Sorting
  As a standard user
  I want to sort products by name
  So that I can browse products in alphabetical order

  Scenario: Sort products by name A to Z
    Given I am on the SauceDemo login page
    When I log in as "standard_user" with password "secret_sauce"
    Then I should be on the inventory page
    When I sort products by "Name (A to Z)"
    Then the products should be sorted alphabetically in ascending order

  Scenario: Sort products by name Z to A
    Given I am on the SauceDemo login page
    When I log in as "standard_user" with password "secret_sauce"
    Then I should be on the inventory page
    When I sort products by "Name (Z to A)"
    Then the products should be sorted alphabetically in descending order
