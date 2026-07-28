// Express server for the task list app.
//
// Items are held in a plain in-memory array, so they reset every time the
// server restarts. Swapping this for a real database comes in a later task.

const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON request bodies.
app.use(express.json());

// ---------------------------------------------------------------------------
// In-memory store
// ---------------------------------------------------------------------------

const PRIORITIES = ["low", "medium", "high"];

let items = [
  {
    id: 1,
    title: "Set up the project repository",
    dueDate: "2026-07-27",
    priority: "low",
    completed: true,
  },
  {
    id: 2,
    title: "Build the semantic HTML structure",
    dueDate: "2026-07-28",
    priority: "medium",
    completed: false,
  },
];

let nextId = 3;

// Validates the body of a create/update request. Returns an error message, or
// null when the body is usable.
function validateItem(body) {
  if (typeof body !== "object" || body === null) {
    return "Request body must be a JSON object.";
  }

  if (typeof body.title !== "string" || body.title.trim() === "") {
    return "A non-empty 'title' is required.";
  }

  if (body.priority !== undefined && !PRIORITIES.includes(body.priority)) {
    return `'priority' must be one of: ${PRIORITIES.join(", ")}.`;
  }

  if (body.completed !== undefined && typeof body.completed !== "boolean") {
    return "'completed' must be a boolean.";
  }

  return null;
}

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

// Test endpoint.
app.get("/", (request, response) => {
  response.json({ message: "Server is running" });
});

// List every item.
app.get("/api/items", (request, response) => {
  response.status(200).json(items);
});

// Fetch a single item.
app.get("/api/items/:id", (request, response) => {
  const item = items.find((candidate) => candidate.id === Number(request.params.id));

  if (!item) {
    return response.status(404).json({ error: "Item not found" });
  }

  response.status(200).json(item);
});

// Create an item.
app.post("/api/items", (request, response) => {
  const problem = validateItem(request.body);

  if (problem) {
    return response.status(400).json({ error: problem });
  }

  const item = {
    id: nextId++,
    title: request.body.title.trim(),
    dueDate: request.body.dueDate || null,
    priority: request.body.priority || "medium",
    completed: request.body.completed || false,
  };

  items.push(item);

  response.status(201).location(`/api/items/${item.id}`).json(item);
});

// Replace an existing item.
app.put("/api/items/:id", (request, response) => {
  const index = items.findIndex((candidate) => candidate.id === Number(request.params.id));

  if (index === -1) {
    return response.status(404).json({ error: "Item not found" });
  }

  const problem = validateItem(request.body);

  if (problem) {
    return response.status(400).json({ error: problem });
  }

  // The id stays fixed — only the item's own fields are replaced.
  const updated = {
    id: items[index].id,
    title: request.body.title.trim(),
    dueDate: request.body.dueDate || null,
    priority: request.body.priority || "medium",
    completed: request.body.completed || false,
  };

  items[index] = updated;

  response.status(200).json(updated);
});

// Delete an item.
app.delete("/api/items/:id", (request, response) => {
  const index = items.findIndex((candidate) => candidate.id === Number(request.params.id));

  if (index === -1) {
    return response.status(404).json({ error: "Item not found" });
  }

  const [removed] = items.splice(index, 1);

  response.status(200).json({ message: "Item deleted", item: removed });
});

// Anything else is not a route we know about.
app.use((request, response) => {
  response.status(404).json({ error: "Not found" });
});

// Malformed JSON in the request body reaches Express as an error — answer with
// JSON rather than the default HTML error page.
app.use((error, request, response, next) => {
  if (error instanceof SyntaxError && "body" in error) {
    return response.status(400).json({ error: "Request body is not valid JSON." });
  }

  next(error);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;
