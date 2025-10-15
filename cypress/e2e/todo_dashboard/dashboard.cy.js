describe("Dashboard  Automation", () => {
  let testData;

  // Load test data
  before(() => {
    cy.fixture("dashboard/dashboard_data").then((data) => {
      testData = data;
    });
  });

  // Use session login before each test
  beforeEach(() => {
    cy.loginWithSession();
    cy.visit("/");
  });

  // Dashboard UI checks
  it("should display all key dashboard sections", () => {
    // wrapper
    cy.get(".data-container.row.row-3").should("be.visible");

    // first block: Today's tasks
    cy.get(".data-container.row.row-3 .data")
      .eq(0)
      .within(() => {
        cy.get(".data-header").should("contain.text", "Today's tasks");
        cy.get(".data-count").should("not.be.empty"); // or check value
      });

    // second block: Upcoming tasks
    cy.get(".data-container.row.row-3 .data")
      .eq(1)
      .within(() => {
        cy.get(".data-header").should("contain.text", "Upcoming tasks");
        cy.get(".data-count").should("not.be.empty");
      });

    // third block: Overdue tasks
    cy.get(".data-container.row.row-3 .data")
      .eq(2)
      .within(() => {
        cy.get(".data-header").should("contain.text", "Overdue tasks");
        cy.get(".data-count").should("not.be.empty");
      });
  });

  // Create new Task
  it("should allow creating a new task", () => {
    // Click "Create new task" button
    cy.get("button.btn").contains("Create new task").click();

    // Check that the modal opened
    cy.get("mat-dialog-container#add-task").should("be.visible");

    // Check the form title inside modal
    cy.get("mat-dialog-container#add-task")
      .contains("p", "Create task")
      .should("be.visible");

    // Fill "Task name"
    cy.get("mat-dialog-container#add-task")
      .find('input[placeholder="Enter task name"]')
      .type(testData.task.title);

    // Select "Choose priority"
    // Open the priority dropdown
    cy.get('mat-select[formcontrolname="priority"]').click();

    // Select the option by text
    cy.get(".mat-select-arrow ng-tns-c63-5")
      .should("be.visible") // gets all options in the overlay
      .contains(testData.task.priority)
      .click();

    //Set date & time
    cy.get("mat-dialog-container#add-task")
      .find('input[placeholder="Choose date and time"]')
      .type(testData.task.date);
    cy.log(testData.task.date);

    // Submit the task
    cy.get("mat-dialog-container#add-task")
      .contains("button", "Add Task")
      .click();

    // Verify task added in the list (your existing selector)
    cy.get('[data-cy="task-list"]').should("contain.text", testData.task.title);
  });

  /* LIST MAKE IT ENABLE */

  it("should create lists and verify their presence one after another", () => {
    testData.list.forEach((list) => {
      cy.createList(list.name);
      cy.get(".list-names-container").should("contain", list.name);
    });
  });
});
