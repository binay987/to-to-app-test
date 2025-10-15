describe("LOCAL_TODO Dashboard Tests", () => {
  let taskId;
  beforeEach(() => {
    cy.crudLogin(); // logs in via API
    cy.visit("/web");
  });
  afterEach(() => {
    // Cleanup after each test (delete all created tasks)
    if (createdTasks.length > 0) {
      createdTasks.forEach((id) => {
        cy.deleteTask(id);
      });
      createdTasks = [];
    }
  });
  it("should show dashboard after login", () => {
    cy.get(".o_main_navbar").should("be.visible");
  });
  it("should navigate to the todo page", () => {
    cy.get(".o_menu_brand").contains("Discuss");
    cy.get(".dropdown").click();
    cy.get(".dropdown-menu > a").contains("Todo").click();
    cy.contains("TODO APP").should("be.visible");
  });

  it("should create a new task", () => {
    cy.createTask("my task", "570", "3", "08/20/2025 10:54 AM").then((id) => {
      taskId = id;
      expect(taskId).to.exist;
    });
    cy.get(".dropdown").click();
    cy.get(".dropdown-menu > a").contains("Todo").click();
  });

  it("should fetch tasks successfully", () => {
    cy.getTasks().then((tasks) => {
      // Check structure of response
      expect(tasks).to.have.property("today_task");
      expect(tasks).to.have.property("upcoming_task");
      expect(tasks).to.have.property("overdue_task");

      // Verify at least one today task exists
      if (tasks.today_task.length > 0) {
        const firstTask = tasks.today_task[0];
        expect(firstTask).to.have.property("id");
        expect(firstTask).to.have.property("name");
        expect(firstTask).to.have.property("priority");
        //cy.log("First Today Task:", firstTask.name);
      }

      // Verify upcoming task has correct structure
      if (tasks.upcoming_task.length > 0) {
        expect(tasks.upcoming_task[0]).to.have.property("date_time");
      }
    });
    cy.get(".dropdown").click();
    cy.get(".dropdown-menu > a").contains("Todo").click();
  });

  it("should update a task successfully", () => {
    // data to update
    const taskName = "my task";
    const taskId = "570"; // from  payload
    const priority = "3";
    const dateTime = "08/21/2025 1:27 PM"; // new date/time

    // Call update command
    cy.updateTask(taskName, taskId, priority, dateTime);
    cy.get(".dropdown").click();
    cy.get(".dropdown-menu > a").contains("Todo").click();
  });

  //update task
   it("should update a task successfully", () => {
    const taskName = "binaya";
    const taskId = "570";          
    const priority = "3";
    const dateTime = "08/21/2025 1:27 PM"; 

    // Call update command
    cy.updateTask(taskName, taskId, priority, dateTime);
    cy.get(".dropdown").click();
    cy.get(".dropdown-menu > a").contains("Todo").click();

  });

  //delete task
  it("should delete a task successfully", () => {
    const taskId = 141050188; 
    // Call delete command
    cy.deleteTask(taskId);
    cy.get(".dropdown").click();
    cy.get(".dropdown-menu > a").contains("Todo").click();

  });
});

