// Basic Express server for the task list app.
//
// For now it exposes a single test endpoint at GET /. The front end is still
// opened directly as a file; wiring the two together comes in a later task.

const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON request bodies, ready for the endpoints added in later tasks.
app.use(express.json());

// Test endpoint.
app.get("/", (request, response) => {
  response.json({ message: "Server is running" });
});

// Anything else is not a route we know about.
app.use((request, response) => {
  response.status(404).json({ error: "Not found" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;
