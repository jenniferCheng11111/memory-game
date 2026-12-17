const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // Start the game with `npm run dev` first; the tests open this address.
    baseUrl: "http://localhost:5174",
  },
});
