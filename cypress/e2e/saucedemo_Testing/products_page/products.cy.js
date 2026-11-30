import LoginHelper from '../../../support/saucedemo_files/login_helper'
import ProductsHelper from '../../../support/saucedemo_files/products_helper'
const login = new LoginHelper()
const products = new ProductsHelper()

describe('Products Tests - Standard User', () => {

  beforeEach(() => {
    login.visitLoginPage()
    login.enterUsername('standard_user')
    login.enterPassword('secret_sauce')
    login.clickLogin()
    login.verifySuccessfulLogin()
  })

  // TC-007 Verify Products Display
  it('TC-007: Verify Products Display', () => {
    products.verifyProductsPage()
  })

  // TC-008 Product Details
  it('TC-008: Verify Product Details', () => {
    products.openProductDetails('Sauce Labs Backpack')
    products.verifyProductDetails('Sauce Labs Backpack')
  })

  // TC-009 Sort Name A-Z
  it('TC-009: Sort Products Name A-Z', () => {
    products.sortProducts('az')
    products.verifyNameAscending()
  })

  // TC-010 Sort Name Z-A
  it('TC-010: Sort Products Name Z-A', () => {
    products.sortProducts('za')
    products.verifyNameDescending()
  })

  // TC-011 Sort Price Low to High
  it('TC-011: Sort Products Price Low to High', () => {
    products.sortProducts('lohi')
    products.verifyPriceAscending()
  })

  // TC-012 Sort Price High to Low
  it('TC-012: Sort Products Price High to Low', () => {
    products.sortProducts('hilo')
    products.verifyPriceDescending()
  })

})


describe('Products Tests - Problem User', () => {

  beforeEach(() => {
    login.visitLoginPage()
    login.enterUsername('problem_user')
    login.enterPassword('secret_sauce')
    login.clickLogin()
    login.verifySuccessfulLogin()
  })

  // TC-026 Problem User Sort Name A-Z
  it('TC-026: Problem User Sort Name A-Z', () => {
    products.sortProducts('az')
    products.verifyNameAscending()
  })

  // TC-027 Problem User Sort Name Z-A
  it('TC-027: Problem User Sort Name Z-A', () => {
    products.sortProducts('za')
    products.verifyNameDescending()
  })

  // TC-028 Problem User Sort Price Low to High
  it('TC-028: Problem User Sort Price Low to High', () => {
    products.sortProducts('lohi')
    products.verifyPriceAscending()
  })

  // TC-029 Problem User Sort Price High to Low
  it('TC-029: Problem User Sort Price High to Low', () => {
    products.sortProducts('hilo')
    products.verifyPriceDescending()
  })

  // TC-031 Problem User Verify Product Images
  it('TC-031: Problem User Verify Product Images', () => {
    products.verifyProductImages()
  })

})
