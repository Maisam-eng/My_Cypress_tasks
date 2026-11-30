
class ShoppingCartHelper {

  // Add Product to Cart
  addProductToCart(productName) {
    cy.contains('.inventory_item', productName).within(() => {
      cy.get('.inventory_item_name')
        .invoke('text')
        .then((name) => {
          expect(name.trim()).to.equal(productName)
        })

      cy.contains('button', 'Add to cart').click()
    })
  }

  // Verify Product Button State
  verifyProductButtonState(productName, buttonText) {
    cy.contains('.inventory_item', productName)
      .find('button')
      .should('have.text', buttonText)
  }

  // Open Shopping Cart
  openCart() {
    cy.get('.shopping_cart_link').click()
  }

  // Verify Cart Badge
  verifyCartBadge(count) {
    if (count === 0) {
      cy.get('.shopping_cart_badge').should('not.exist')
    } else {
      cy.get('.shopping_cart_badge')
        .should('be.visible')
        .and('have.text', count.toString())
    }
  }

  // Verify Product in Cart
  verifyProductInCart(productName) {
    cy.contains('.cart_item', productName).within(() => {
      cy.get('.inventory_item_name')
        .should('have.text', productName)

      cy.get('.cart_quantity').should('be.visible')
      cy.get('.inventory_item_price').should('be.visible')
    })
  }

  // Verify Cart Items Count
  verifyCartItemsCount(count) {
    cy.get('.cart_item').should('have.length', count)
  }

  // Add All Products to Cart
  addAllProductsToCart() {
    cy.get('.inventory_item_name').then(($names) => {
      const productNames = [...$names].map(item =>
        item.innerText.trim()
      )

      cy.wrap(productNames).as('expectedProductNames')
    })

    cy.get('.inventory_item').each(($product) => {
      cy.wrap($product)
        .find('button')
        .should('have.text', 'Add to cart')
        .click()
    })
  }

  // Verify Cart Badge Matches Products
  verifyCartBadgeMatchesProducts() {
    cy.get('@expectedProductNames').then((names) => {
      this.verifyCartBadge(names.length)
    })
  }

  // Verify All Products in Cart
  verifyAllProductsInCart() {
    cy.get('@expectedProductNames').then((expectedNames) => {
      cy.get('.cart_item')
        .should('have.length', expectedNames.length)

      cy.get('.cart_item .inventory_item_name').then(($items) => {
        const actualNames = [...$items].map(item =>
          item.innerText.trim()
        )

        expect(actualNames).to.have.members(expectedNames)
      })
    })
  }

  // Remove Product from Cart
  removeProductFromCart(productName) {
    cy.contains('.cart_item', productName)
      .find('button')
      .contains('Remove')
      .click()
  }

  // Verify Empty Cart
  verifyEmptyCart() {
    cy.get('.cart_item').should('have.length', 0)
    cy.get('.shopping_cart_badge').should('not.exist')
  }

  // Continue Shopping
  continueShopping() {
    cy.get('[data-test="continue-shopping"]').click()
  }

}

export default ShoppingCartHelper
