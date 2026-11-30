
class CheckoutHelper {

  // Open Checkout Page
  openCheckout() {
    cy.openCheckout()
  }

  // Fill Checkout Information
  fillInformation(firstName, lastName, postalCode) {
    cy.fillCheckoutInformation(firstName, lastName, postalCode)
  }

  // Continue Checkout
  continueCheckout() {
    cy.continueCheckout()
  }

  // Verify Checkout Validation Error
  verifyValidationError(message) {
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', message)
  }

  // Verify First Name and Last Name Fields
  verifySeparateNameFields(firstName, lastName) {
    cy.get('[data-test="firstName"]')
      .should('have.value', firstName)

    cy.get('[data-test="lastName"]')
      .should('have.value', lastName)
  }

// Verify Last Name Input and Checkout Progress
verifyLastNameInputAndContinue(firstName, lastName, postalCode) {

  cy.get('[data-test="firstName"]')
    .type(firstName)
    .should('have.value', firstName)

  cy.get('[data-test="lastName"]')
    .type(lastName)
    .should('have.value', lastName)

  cy.get('[data-test="firstName"]')
    .should('have.value', firstName)

  cy.get('[data-test="postalCode"]')
    .type(postalCode)

  this.continueCheckout()

  cy.url().should('include', '/checkout-step-two.html')
}

  // Verify Order Overview Totals
  verifyOrderOverviewTotals() {
    cy.get('.cart_item .inventory_item_price').then(($prices) => {
      const itemsSubtotal = [...$prices].reduce((sum, item) => {
        return sum + Number(item.innerText.replace('$', ''))
      }, 0)

      cy.get('.summary_subtotal_label').invoke('text').then((text) => {
        const subtotal = Number(text.replace(/[^\d.]/g, ''))

        expect(subtotal).to.be.closeTo(itemsSubtotal, 0.01)

        cy.get('.summary_tax_label').invoke('text').then((taxText) => {
          const tax = Number(taxText.replace(/[^\d.]/g, ''))

          expect(tax).to.be.closeTo(subtotal * 0.08, 0.01)

          cy.get('.summary_total_label').invoke('text').then((totalText) => {
            const total = Number(totalText.replace(/[^\d.]/g, ''))

            expect(total).to.be.closeTo(subtotal + tax, 0.01)
          })
        })
      })
    })
  }

  // Finish Order
  finishOrder() {
    cy.finishCheckout()
  }

  // Verify Order Confirmation
  verifyOrderConfirmation() {
    cy.get('.complete-header')
      .should('be.visible')
      .and('have.text', 'Thank you for your order!')

    cy.get('.complete-text').should('be.visible')
  }

}

export default CheckoutHelper
