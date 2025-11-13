// cypress/support/e2e.js
// Ignore uncaught exceptions
Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
});
