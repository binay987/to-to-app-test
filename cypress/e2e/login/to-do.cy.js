describe("Login Page", () => {
  const s = {
    header: ".container-login-header",
    info: ".container-login-info",
    text: ".container-login-text",
    email: "#email",
    password: "#password",
    loginBtn: "app-button button",
    forgotPassword: ".forgot-password",
    createAccount: ".create-account",
    toastMessage: ".toast-message",
  };

  let data;

  before(() => {
    cy.fixture("login/login_data").then((d) => (data = d));
  });

  beforeEach(() => {
    cy.visit("/");
    // intercept calls that happen only after a successful login bajssasbaisi
    cy.intercept("GET", "**/lists").as("getLists");
    cy.intercept("GET", "**/tasks*").as("getTasks");
  });



  it("should render all login form elements", () => {
    cy.get(s.header).should("be.visible").and("have.text", "TODO APP");
    cy.get(s.info)
      .should("be.visible")
      .and("have.text", "Login to your account");
    cy.get(s.text).should("contain.text", "Welcome back");

    cy.get(s.email)
      .should("be.visible")
      .and("have.attr", "placeholder", "example@example.com");
    cy.get(s.password)
      .should("be.visible")
      .and("have.attr", "placeholder", "Your Password");

    cy.get(s.forgotPassword)
      .should("be.visible")
      .and("contain.text", "Forgot password?");
    cy.get(s.loginBtn).should("be.visible").and("contain.text", "Login");
    cy.get(s.createAccount)
      .should("be.visible")
      .and("contain.text", "Create new account");
  });

  it("should log in with valid credentials", () => {
    const { validUser } = data;

    cy.login(validUser.email, validUser.password);

    // the app loads lists and tasks after a successful login
    cy.wait("@getLists", { timeout: 10000 })
      .its("response.statusCode")
      .should("eq", 200);
    cy.wait("@getTasks", { timeout: 10000 })
      .its("response.statusCode")
      .should("eq", 200);

    // login form inputs should no longer be present
    cy.get(s.email).should("not.exist");
    cy.get(s.password).should("not.exist");
  });

  it("should show an error with invalid credentials", () => {
    const { invalidUser } = data;

    cy.login(invalidUser.email, invalidUser.password);
    cy.get(s.toastMessage, { timeout: 8000 }).should(
      "contain.text",
      "User not found"
    );

    // still on login form
    cy.get(s.email).should("be.visible");
    cy.get(s.password).should("be.visible");
  });
});
