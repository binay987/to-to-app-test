describe("ERP Dashboard Tests", () => {
  beforeEach(() => {
    cy.apiLogin(); // logs in via API
    cy.visit("https://erptest.bajratechnologies.com/web");
  });

  it("should show dashboard after login", () => {
    cy.get(".o_main_navbar").should("be.visible");
    cy.get('a.o_menu_brand').contains('Discuss').should('be.visible');

  });
});
