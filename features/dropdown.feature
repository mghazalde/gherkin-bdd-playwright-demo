@dropdown
Feature: Dropdown list
  As a user
  I want to pick an option from a list
  So that the page keeps my choice

  Background:
    Given I am on the dropdown page

  Scenario: No option is selected at first
    Then the dropdown shows "Please select an option"

  Scenario Outline: Selecting an option
    When I select "<option>" from the dropdown
    Then the dropdown value is "<value>"

    Examples:
      | option   | value |
      | Option 1 | 1     |
      | Option 2 | 2     |
