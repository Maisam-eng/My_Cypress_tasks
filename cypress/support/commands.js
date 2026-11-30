// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })



// Open Checkout
Cypress.Commands.add('openCheckout', () => {
  cy.get('.shopping_cart_link').click()
  cy.get('[data-test="checkout"]').click()
})

// Fill Checkout Information
Cypress.Commands.add('fillCheckoutInformation', (firstName, lastName, postalCode) => {
  if (firstName !== null) {
    cy.get('[data-test="firstName"]').type(firstName)
  }

  if (lastName !== null) {
    cy.get('[data-test="lastName"]').type(lastName)
  }

  if (postalCode !== null) {
    cy.get('[data-test="postalCode"]').type(postalCode)
  }
})

// Continue Checkout
Cypress.Commands.add('continueCheckout', () => {
  cy.get('[data-test="continue"]').click()
})

// Finish Checkout
Cypress.Commands.add('finishCheckout', () => {
  cy.get('[data-test="finish"]').click()
})
