describe("Forgot Password within login tests", () => {
  let forgetData;

  before(() => {
    cy.fixture("login/forget_password").then((data) => {
      forgetData = data;
    });
  });

  beforeEach(() => {
    cy.visitForgotPassword();
  });

  afterEach(() => {
    cy.log("Each Testing Completed");
  });

  after(() => {
    cy.log("All Tests Completed");
  });

  // Blank email test
  it("Empty email should be invalid", () => {
    cy.get("#email").clear();
    cy.get(".btn").should("be.disabled");
    cy.contains("Email is required").should("be.visible");
  });

  // Invalid email 
  it("Invalid email format should throw error", () => {
    cy.get("input#email").clear().type(forgetData.falseEmail);
    cy.get("button.btn").should("be.disabled");
    cy.contains("Invalid Pattern").should("be.visible");
  });

  // Valid email flow
  it("Success modal should pop up for valid email", () => {
    cy.requestPasswordReset(Cypress.env("validemail"));
    cy.contains("Email has been sent!").should("be.visible");
    cy.contains("Please check your inbox").should("be.visible");
  });

  // Back to login
  it("should navigate back to login page after email is sent", () => {
    cy.requestPasswordReset(Cypress.env("CYPRESS_USERNAME"));
    cy.get(".mat-focus-indicator").click();
    cy.url().should("include", "/login");
  });
});
