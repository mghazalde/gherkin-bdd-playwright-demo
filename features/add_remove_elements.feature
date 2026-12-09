@elements
Feature: Add and remove elements
  As a tester
  I want to add and delete elements on the page
  So that I can check the page keeps its state correct

  Background:
    Given I am on the add and remove elements page

  Scenario: Adding elements
    When I add 3 elements
    Then I see 3 delete buttons

  Scenario: Removing an element
    Given I have added 2 elements
    When I delete 1 element
    Then I see 1 delete button
