const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    //define url to start
    baseUrl: 'https://advantageonlineshopping.com',

    //don't run cypress after every file change  
    watchForFileChanges: false,

    //resolution configuration
    viewportWidth: 1440,
    viewportHeight: 900,

    setupNodeEvents(on, config) {
    //implement node event listeners here
    },
  },
});
