Feature: Ecommerce validations
  @Regression
  Scenario: Placing the order
    Given a login to Ecommerce application with "itskuldeep86@gmail.com" and "Password@123"
    When Add "ZARA COAT 4" to Cart
    Then Verify "ZARA COAT 3" is displayed in the cart
    When Enter valid details and place the Order
    Then Verify order is present in the Orderhistory

  @Validation
  Scenario Outline: Verify invalid login error message
    Given a login to Ecommerce2 application with "<username>" and "<password>"
    Then Verify Error message is displayed

    Examples:
      | username               | password     |
      | itskuldeep86@gmail.com | Password@123 |
      | hello223@gmail.com     | Passme@123   |
