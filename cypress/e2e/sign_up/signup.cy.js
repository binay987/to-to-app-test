describe("Signup Page Automation", () => {
  let signupData;

  before(() => {
    cy.fixture("sign_up/signup_data").then((data) => {
      signupData = data;
    });
  });

  beforeEach(() => {
    cy.visit("/");
    cy.get(".create-account").click();
  });

  // 1. Empty fields validation
  it("should show errors when fields are empty", () => {
    cy.get("#username").clear();
    cy.get('input[name="gender"]').each(($el) => {
      cy.wrap($el).should("not.be.checked");
    });
    cy.get("#dob").clear();
    cy.get("#phone").clear();
    cy.get("#email").clear();
    cy.get(".btn").should("be.disabled");
    cy.contains("Username is required").should("be.visible");
    cy.contains("Date of Birth is required").should("be.visible");
    cy.contains("Phone is required").should("be.visible");
    cy.contains("Email is required").should("be.visible");
  });

  // 2. Gender selection
  it("should allow selecting each gender option", () => {
    cy.get('input[name="gender"]').should("have.length", 3);
    cy.get('input[name="gender"][value="male"]').check().should("be.checked");
    cy.get('input[name="gender"][value="female"]').check().should("be.checked");
    cy.get('input[name="gender"][value="others"]').check().should("be.checked");
  });

  // 3. Invalid input validation
  it("should show errors for invalid phone, email, or future DOB", () => {
    signupData.invalidUsers.forEach((user) => {
      cy.fillSignupForm(
        user.name,
        user.dob,
        user.countryCode,
        user.phone,
        user.email,
        user.gender
      );
      cy.contains("Invalid Pattern").should("be.visible");
      if (user.phone.length !== 10 || /\D/.test(user.phone)) {
        cy.contains("Please enter a valid phone number").should("be.visible");
      }
      const today = new Date().toISOString().split("T")[0];
      if (user.dob > today) {
        cy.get(".btn").should("be.disabled");
      }
    });
  });

  // 4. Valid input flow
  it("should redirect to password page on valid details", () => {
    signupData.validUsers.forEach((user) => {
      cy.fillSignupForm(
        user.name,
        user.dob,
        user.countryCode,
        user.phone,
        user.email,
        user.gender
      );

      cy.get(".btn").should("not.be.disabled").click();
      cy.contains("Welcome To TODO App").should("be.visible");
      cy.get("p.container-password-info").should("be.visible");

      cy.visit("/");
      cy.get(".create-account").click();
    });
  });

  // 5. Navigation to login page
  it("should navigate to login page", () => {
    cy.get(".-login").click();
    cy.url().should("include", "/login");
  });
});
