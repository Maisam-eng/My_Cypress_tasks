import LoginHelper from '../../../support/saucedemo_files/login_helper'
import ShoppingCartHelper from '../../../support/saucedemo_files/shopping_cart_helper'
const login = new LoginHelper()
const cart = new ShoppingCartHelper()


describe('Shopping Cart Tests - Standard User', () => {

  beforeEach(() => {
    login.visitLoginPage()
    login.enterUsername('standard_user')
    login.enterPassword('secret_sauce')
    login.clickLogin()
    login.verifySuccessfulLogin()
  })

  // TC-013 Add One Product to Cart
  it('TC-013: Add One Product to Cart', () => {
    cart.addProductToCart('Sauce Labs Backpack')

    cart.verifyCartBadge(1)
    cart.verifyProductButtonState('Sauce Labs Backpack', 'Remove')
  })

  // TC-014 Add Multiple Products to Cart
  it('TC-014: Add Multiple Products to Cart', () => {
    cart.addProductToCart('Sauce Labs Backpack')
    cart.addProductToCart('Sauce Labs Bike Light')

    cart.verifyCartBadge(2)
  })

  // TC-015 Verify Cart Products and Details
  it('TC-015: Verify Cart Products and Details', () => {
    cart.addProductToCart('Sauce Labs Backpack')
    cart.addProductToCart('Sauce Labs Bike Light')

    cart.openCart()

    cart.verifyCartItemsCount(2)
    cart.verifyProductInCart('Sauce Labs Backpack')
    cart.verifyProductInCart('Sauce Labs Bike Light')
  })

  // TC-016 Remove Product from Cart
  it('TC-016: Remove Product from Cart', () => {
    cart.addProductToCart('Sauce Labs Backpack')
    cart.addProductToCart('Sauce Labs Bike Light')

    cart.openCart()

    cart.removeProductFromCart('Sauce Labs Backpack')

    cart.verifyCartItemsCount(1)
    cart.verifyProductInCart('Sauce Labs Bike Light')
    cart.verifyCartBadge(1)
  })

  // TC-023 Continue Shopping
  it('TC-023: Continue Shopping', () => {
    cart.openCart()

    cart.continueShopping()

    cy.url().should('include', '/inventory.html')
    cy.get('.inventory_item').should('be.visible')
  })

  // TC-024 Remove All Items from Cart
  it('TC-024: Remove All Items from Cart', () => {
    cart.addProductToCart('Sauce Labs Backpack')
    cart.addProductToCart('Sauce Labs Bike Light')

    cart.openCart()

    cart.removeProductFromCart('Sauce Labs Backpack')
    cart.removeProductFromCart('Sauce Labs Bike Light')

    cart.verifyEmptyCart()
    cart.verifyCartBadge(0)
  })

})


describe('Shopping Cart Tests - Problem User', () => {

  beforeEach(() => {
    login.visitLoginPage()
    login.enterUsername('problem_user')
    login.enterPassword('secret_sauce')
    login.clickLogin()
    login.verifySuccessfulLogin()
  })

  // TC-025 Problem User Add All Products to Cart
  it('TC-025: Problem User Add All Products to Cart', () => {

    // Add all products displayed on Products page
    cart.addAllProductsToCart()

    // Verify cart badge matches the number of products
    cart.verifyCartBadgeMatchesProducts()

    // Open Shopping Cart
    cart.openCart()

    // Verify all products were added to cart
    cart.verifyAllProductsInCart()

  })


})
