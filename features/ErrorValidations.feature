Feature: Ecommerce validations

  @Validation
  Scenario Outline: Verify invalid login error message
    Given a login to Ecommerce2 application with "<username>" and "<password>"
    Then Verify Error message is displayed

    Examples:
      | username               | password     |
      | itskuldeep86@gmail.com | Password@123 |
      | hello223@gmail.com     | Passme@123   |
