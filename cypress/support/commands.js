Cypress.Commands.add("loginWithSession", () => {
  cy.session("admin-session", () => {
    cy.visit("/"); // visit login page
    cy.get('input[name="email"]').type(Cypress.env("CYPRESS_USERNAME"));
    cy.get('input[name="password"]').type(Cypress.env("CYPRESS_PASSWORD"));
    cy.get("app-button button").click();

    // wait until token appears in localStorage
    cy.window().its("localStorage.token").should("exist");
  });
});

//api_erptest

Cypress.Commands.add("apiLogin", () => {
  cy.session("erp-form-login", () => {
    // Step 1: visit login page to get CSRF + db
    cy.request("GET", "https://erptest.bajratechnologies.com/web/login").then(
      (resp) => {
        // Extract hidden inputs
        const $html = Cypress.$(resp.body);
        const csrf = $html.find('input[name="csrf_token"]').val();
        const db = $html.find('input[name="db"]').val();

        // Step 2: send login POST
        cy.request({
          method: "POST",
          url: "https://erptest.bajratechnologies.com/web/login",
          form: true,
          body: {
            login: Cypress.env("USERNAME"),
            password: Cypress.env("PASSWORD"),
            db: db,
            csrf_token: csrf,
          },
        }).then((resp2) => {
          expect([200, 303]).to.include(resp2.status); // redirect or OK
        });
      }
    );
  });
});

//api_CRUD_login
Cypress.Commands.add('crudLogin', () => {
  cy.request('GET', 'http://192.168.88.52:8070/web/login').then((resp) => {
    const $html = Cypress.$(resp.body);
    const csrf = $html.find('input[name="csrf_token"]').val();

    cy.request({
      method: "POST",
      url: "http://192.168.88.52:8070/web/login",
      form: true,
      body: {
        login: Cypress.env("CRUD_NAME"),
        password: Cypress.env("CRUD_PASSWROD"),  
        csrf_token: csrf,
        db: "yourDatabaseName"      
      }
    });
  });
});

Cypress.Commands.add('createTask', (taskName, userId, priority, dueDate) => {
  return cy.request({
    method: 'POST',
    url: '/web/dataset/call_kw/todo.task/create_task',
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest'
    },
    body: {
      jsonrpc: '2.0',
      method: 'call',
      params: {
        args: [taskName, userId, priority, dueDate],
        kwargs: {
          context: {
            lang: 'en_US',
            tz: 'Europe/Brussels',
            uid: userId,
            allowed_company_ids: [1]
          }
        }
      },
      model: 'todo.task',
      method: 'create_task',
      id: 304662462
    }
  }).then((resp) => {
    expect(resp.status).to.eq(200);
    return resp.body.result; 
  });
});


//crud read operation for get_task_values

Cypress.Commands.add("getTasks", () => {
  return cy.request({
    method: "POST",
    url: "/web/dataset/call_kw/todo.task/get_task_values",
    body: {
      jsonrpc: "2.0",
      method: "call",
      params: {
        model: "todo.task",
        method: "get_task_values",
        args: [],
        kwargs: {}
      },
      id: Date.now()
    }
  }).then((response) => {
    expect(response.status).to.eq(200); // Ensure API call success
    return response.body.result;       // Return only result (today, upcoming, overdue)
  });
});


//crud_update operation 

Cypress.Commands.add("updateTask", (taskName, taskId, priority, dateTime) => {
  return cy.request({
    method: "POST",
    url: "/web/dataset/call_kw/todo.task/update_tasks",
    body: {
      jsonrpc: "2.0",
      method: "call",
      params: {
        model: "todo.task",
        method: "update_tasks",
        args: [taskName, taskId, priority, dateTime],
        kwargs: {}
      },
      id: Date.now()
    }
  }).then((response) => {
    expect(response.status).to.eq(200);       // Ensure API call success
    //expect(response.body.result).to.eq(true); // Ensure task updated successfully
  });
});




Cypress.Commands.add("login", (email, password) => {
  cy.get("#email").clear().type(email);
  cy.get("#password").clear().type(password);
  cy.get("app-button button").click();
});

Cypress.Commands.add(
  "fillSignupForm",
  (name, dob, countryCode, phone, email, gender) => {
    cy.get("#username").clear().type(name);
    cy.get("#dob").clear().type(dob);
    cy.get("#phone").clear().type(phone);
    cy.get("#email").clear().type(email);
    cy.get(`input[name="gender"][value="${gender}"]`).check();
  }
);


//crud Update operation 
Cypress.Commands.add("updateTask", (taskName, taskId, priority, dateTime) => {
  return cy.request({
    method: "POST",
    url: "/web/dataset/call_kw/todo.task/update_tasks",
    body: {
      jsonrpc: "2.0",
      method: "call",
      params: {
        model: "todo.task",
        method: "update_tasks",
        args: [taskName, taskId, priority, dateTime],
        kwargs: {}
      },
      id: 141050188
    }
  }).then((response) => {
    expect(response.status).to.eq(200);      
  });
});


//Crud_delete operation
Cypress.Commands.add("deleteTask", (taskId) => {
  return cy.request({
    method: "POST",
    url: "/web/dataset/call_kw/todo.task/delete_task",
    body: {
      jsonrpc: "2.0",
      method: "call",
      params: {
        model: "todo.task",
        method: "delete_task",
        args: [taskId],
        kwargs: {}
      },
      id: 141050188
    }
  }).then((response) => {
    expect(response.status).to.eq(200);       // Ensure API call success
  });
});



// Command to create a new list using a list name
Cypress.Commands.add("createList", (listName) => {
  // Open the create list dialog
  cy.get(".btn").contains("Create new list").click();

  // Type the list name
  cy.get('input[placeholder="Enter list name"]')
    .clear()
    .type(listName, { delay: 500 }); // small delay for Angular detection

  // Force click the Add List button, ignoring the disabled state
  cy.get("button").contains("Add List").click({ force: true });
});
