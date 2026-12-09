@login
Feature: Login
  As a registered user
  I want to log in with my credentials
  So that I can reach the secure area

  Background:
    Given I am on the login page

  @smoke
  Scenario: Successful login
    When I log in as "tomsmith" with password "SuperSecretPassword!"
    Then I see the message "You logged into a secure area!"
    And I am in the secure area

  Scenario: Logging out returns to the login page
    Given I log in as "tomsmith" with password "SuperSecretPassword!"
    When I log out
    Then I see the message "You logged out of the secure area!"
    And I am back on the login page

  Scenario Outline: Login is rejected for invalid credentials
    When I log in as "<username>" with password "<password>"
    Then I see the message "<message>"
    And I stay on the login page

    Examples:
      | username | password             | message                  |
      | tomsmith | wrong-password       | Your password is invalid! |
      | nobody   | SuperSecretPassword! | Your username is invalid! |
