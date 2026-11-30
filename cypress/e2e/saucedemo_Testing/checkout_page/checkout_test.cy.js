import LoginHelper from '../../../support/saucedemo_files/login_helper'
import ShoppingCartHelper from '../../../support/saucedemo_files/shopping_cart_helper'
import CheckoutHelper from '../../../support/saucedemo_files/checkout_helper'
const login = new LoginHelper()
const cart = new ShoppingCartHelper()
const checkout = new CheckoutHelper()


// STANDARD USER
describe('Checkout Tests - Standard User', () => {

  beforeEach(() => {
    login.visitLoginPage()
    login.enterUsername('standard_user')
    login.enterPassword('secret_sauce')
    login.clickLogin()
    login.verifySuccessfulLogin()

    cart.addProductToCart('Sauce Labs Backpack')

    checkout.openCheckout()
  })

  // TC-017 Verify First Name is Required
  it('TC-017: Checkout requires First Name', () => {
    checkout.fillInformation(null, 'Tester', '12345')

    checkout.continueCheckout()

    checkout.verifyValidationError('First Name is required')
  })

  // TC-018 Verify Last Name is Required
  it('TC-018: Checkout requires Last Name', () => {
    checkout.fillInformation('QA', null, '12345')

    checkout.continueCheckout()

    checkout.verifyValidationError('Last Name is required')
  })

  // TC-019 Verify Postal Code is Required
  it('TC-019: Checkout requires Postal Code', () => {
    checkout.fillInformation('QA', 'Tester', null)

    checkout.continueCheckout()

    checkout.verifyValidationError('Postal Code is required')
  })

  // TC-020 Verify Order Overview Totals
  it('TC-020: Verify Subtotal, Tax and Total', () => {
    checkout.fillInformation('QA', 'Tester', '12345')

    checkout.continueCheckout()

    cy.url().should('include', '/checkout-step-two.html')

    checkout.verifyOrderOverviewTotals()
  })

  // TC-021 Verify Order Confirmation
  it('TC-021: Finish Checkout Successfully', () => {
    checkout.fillInformation('QA', 'Tester', '12345')

    checkout.continueCheckout()

    checkout.finishOrder()

    checkout.verifyOrderConfirmation()
  })

})


// PROBLEM USER
describe('Checkout Tests - Problem User', () => {

  beforeEach(() => {
    login.visitLoginPage()
    login.enterUsername('problem_user')
    login.enterPassword('secret_sauce')
    login.clickLogin()
    login.verifySuccessfulLogin()

    cart.addProductToCart('Sauce Labs Backpack')

    checkout.openCheckout()
  })

  // TC-030 Verify First Name and Last Name Fields
  it('TC-030: Verify First Name and Last Name Fields', () => {
    checkout.fillInformation('Sara', 'Khalil', '12345')

    checkout.verifySeparateNameFields('Sara', 'Khalil')
  })

})


// ERROR USER
describe('Checkout Tests - Error User', () => {

  beforeEach(() => {
    login.visitLoginPage()
    login.enterUsername('error_user')
    login.enterPassword('secret_sauce')
    login.clickLogin()
    login.verifySuccessfulLogin()

    cart.addProductToCart('Sauce Labs Backpack')

    checkout.openCheckout()
  })

  // TC-032 Verify Last Name Field
  it('TC-032: Verify Last Name Field Accepts Input', () => {
    checkout.verifyLastNameInputAndContinue('test', 'try', '12345')
  })

  // TC-033 Verify Finish Checkout
  it('TC-033: Verify Finish Completes Checkout', () => {
    checkout.fillInformation('test', 'try', '12345')

    checkout.continueCheckout()

    cy.url().should('include', '/checkout-step-two.html')

    checkout.finishOrder()

    checkout.verifyOrderConfirmation()
  })

})
