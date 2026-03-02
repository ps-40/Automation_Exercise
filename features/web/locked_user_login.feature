@web
Feature: Locked User Authentication Failure
  As a locked out user
  I want to see an appropriate error message when I try to log in
  So that I understand why I cannot access the system

  Scenario: Locked out user cannot log in
    Given I am on the SauceDemo login page
    When I log in as "locked_out_user" with password "secret_sauce"
    Then I should see a login error message containing "Sorry, this user has been locked out"
