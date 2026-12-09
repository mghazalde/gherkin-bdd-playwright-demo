@dynamic
Feature: Dynamic loading
  As a tester
  I want the test to wait for content that loads late
  So that I do not need fixed sleeps

  Scenario: Content that is hidden on the page
    Given I am on the dynamic loading example 1 page
    When I start the loading
    Then I see the text "Hello World!"

  Scenario: Content that is added to the page after loading
    Given I am on the dynamic loading example 2 page
    When I start the loading
    Then I see the text "Hello World!"
