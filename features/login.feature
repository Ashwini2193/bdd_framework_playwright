Feature: Login Functionality

  Scenario: Successful Login

    Given User launches SauceDemo application

    When User enters username "standard_user"

    And User enters password "secret_sauce"

    And User clicks login button

    Then User should navigate to Products page
