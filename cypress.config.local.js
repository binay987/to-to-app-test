const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
     baseUrl: "http://192.168.88.52:8070/",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
