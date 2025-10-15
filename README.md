# Bajra TODO Page – Cypress Tests

This repository contains automated Cypress tests for the ToDo app.  
The tests cover UI validation, negative login scenarios, and valid login functionality  page works correctly.Implement API Testing for CRUD Operation of any function.
Login with API with cy.session.Use fixtures for data.Configure config file.Use concept of intercept.Properly implement hooks.Implement data cleanup after test completion.
---

## Table of Contents
* [Project Structure](#project-structure)
* [Installation & Setup](#installation--setup)
* [Running Tests](#running-tests)
* [Test Scenarios](#test-scenarios)
* [Example Test Code](#example-test-code)
* [Author](#author)

---

## Project Structure
```bash
bajra-login-tests/
- cypress/                     # Cypress main folder
  - e2e/                       # End-to-end test files
    - todo.cy.js         # Login page test file
  - fixtures/                  # Test data files (JSON, etc.)
  - support/                   # Custom commands & support files
    - commands.js              # Cypress custom commands
    - e2e.js                   # Support configuration for tests
- .gitignore                   # Files and folders to ignore in Git
- cypress.config.js            # Cypress configuration file
- package.json                 # Project dependencies and scripts
- README.md                    # Project documentation
```
---

## Installation & Setup

1. **Install Node.js** (if not already installed).  
   Download from [https://nodejs.org](https://nodejs.org) and follow the instructions for your OS.

2. **Install Cypress**
```bash
npm install cypress --save-dev 
```

## Opening/Running 

## 1. Headed Mode

Headed mode opens the interactive Cypress Test Runner (GUI) where you can see tests running in real-time.

```bash
npx cypress open
```

## 2. Headless Mode

Headed mode opens the interactive Cypress Test Runner (GUI) where you can see tests running in real-time.

```bash
npx cypress run 
```

## Author

**Binaya Basnet**  
Kathmandu, Nepal  
binaybasnet987@gmail.com
