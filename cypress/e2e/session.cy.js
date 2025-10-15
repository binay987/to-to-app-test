describe('Authentication with cy.session()', () => {
  beforeEach(() => {
    cy.session('admin-session', () => {
      cy.visit('/'); // visit login page
      cy.get('input[name="email"]').type(Cypress.env('CYPRESS_USERNAME'));
      cy.get('input[name="password"]').type(Cypress.env('CYPRESS_PASSWORD'));
      cy.get('app-button button').click();
      
      // wait until token appears in localStorage
      cy.window().its('localStorage.token').should('exist');
    });
  });

  it('should remain logged in using saved session', () => {
    cy.visit('/'); // now user should already be logged in
    cy.contains('TODO APP').should('be.visible');
  });
});
