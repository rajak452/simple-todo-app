const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const PORT = process.env.PORT || 3000;

// Get todos
app.get("/todos", (req, res) => {
  const data = fs.readFileSync("todos.json", "utf8");
  res.json(JSON.parse(data));
});

// Add todo
app.post("/todos", (req, res) => {
  const todos = JSON.parse(fs.readFileSync("todos.json", "utf8"));
  todos.push({ text: req.body.text });
  fs.writeFileSync("todos.json", JSON.stringify(todos, null, 2));
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
