
class ProductsHelper {

  // Verify Products Page
  verifyProductsPage() {
    cy.url().should('include', '/inventory.html')

    cy.get('.inventory_item').should('be.visible')
    cy.get('.inventory_item_name').should('have.length.greaterThan', 0)
    cy.get('.inventory_item_price').should('have.length.greaterThan', 0)
  }

  // Open Product Details
  openProductDetails(productName) {
    cy.contains('.inventory_item_name', productName).click()
  }

  // Verify Product Details
  verifyProductDetails(productName) {
    cy.get('.inventory_details_name')
      .should('have.text', productName)

    cy.get('.inventory_details_price').should('be.visible')
    cy.get('.inventory_details_desc').should('be.visible')
  }

  // Sort Products
  sortProducts(sortOption) {
    cy.get('[data-test="product-sort-container"]')
      .select(sortOption)
  }

  // Verify Name Sorting A-Z
  verifyNameAscending() {
    cy.get('.inventory_item_name').then(($items) => {
      const names = [...$items].map(item => item.innerText.trim())
      const sortedNames = [...names].sort((a, b) => a.localeCompare(b))

      expect(names).to.deep.equal(sortedNames)
    })
  }

  // Verify Name Sorting Z-A
  verifyNameDescending() {
    cy.get('.inventory_item_name').then(($items) => {
      const names = [...$items].map(item => item.innerText.trim())
      const sortedNames = [...names].sort((a, b) => b.localeCompare(a))

      expect(names).to.deep.equal(sortedNames)
    })
  }

  // Verify Price Low to High
  verifyPriceAscending() {
    cy.get('.inventory_item_price').then(($prices) => {
      const prices = [...$prices].map(item =>
        Number(item.innerText.replace('$', ''))
      )

      const sortedPrices = [...prices].sort((a, b) => a - b)

      expect(prices).to.deep.equal(sortedPrices)
    })
  }

  // Verify Price High to Low
  verifyPriceDescending() {
    cy.get('.inventory_item_price').then(($prices) => {
      const prices = [...$prices].map(item =>
        Number(item.innerText.replace('$', ''))
      )

      const sortedPrices = [...prices].sort((a, b) => b - a)

      expect(prices).to.deep.equal(sortedPrices)
    })
  }

  // TC-031 Verify Product Images
  verifyProductImages() {
    cy.get('.inventory_item').each(($product) => {
      cy.wrap($product)
        .find('.inventory_item_name')
        .invoke('text')
        .then((productName) => {

          cy.wrap($product)
            .find('.inventory_item_img img')
            .should('be.visible')
            .and(($img) => {
              expect($img[0].naturalWidth).to.be.greaterThan(0)
            })

        })
    })
  }

}

export default ProductsHelper
