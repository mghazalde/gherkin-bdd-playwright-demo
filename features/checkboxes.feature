@checkboxes
Feature: Checkboxes
  As a user
  I want to tick and untick checkboxes
  So that the page shows my choice

  Background:
    Given I am on the checkboxes page

  Scenario: Default state
    Then checkbox 1 is unchecked
    And checkbox 2 is checked

  Scenario: Toggling both checkboxes
    When I toggle checkbox 1
    And I toggle checkbox 2
    Then checkbox 1 is checked
    And checkbox 2 is unchecked
