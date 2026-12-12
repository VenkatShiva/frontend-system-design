import express from "express";

import bodyParser from "body-parser";

const app = express();

app.use(bodyParser.json());

const PORT = 5100;

const todos = [
  {
    id: crypto.randomUUID(),
    title: "Task 1",
    completed: false,
  },
  {
    id: crypto.randomUUID(),
    title: "Task 2",
    completed: false,
  },
  {
    id: crypto.randomUUID(),
    title: "Task 3",
    completed: false,
  },
];

app.all("/", (req, res) => {
  console.log("req-->", req.url);
  //   console.log("res-->", res);
  res.json("I'm Up");
});

// Read
app.get("/todos", (req, res) => {
  res.send(todos);
});

// Create

app.post("/todos", (req, res) => {
  const newTodo = req.body;
  if (!newTodo?.title) {
    res.status(400).json({ message: "Title must not be empty" });
    return
  }
  console.log(crypto.randomUUID());
  todos.push({
    id: crypto.randomUUID(),
    title: newTodo?.title || "",
    completed: newTodo?.completed || false,
  });
  res.status(201).send({ message: "New todo added" });
});

// Update

app.put("/todos/:id", (req, res) => {
  const id = req.params.id;
  const body = req.body;
  const todo = todos.find((todo) => todo.id === id);
  if (!todo) return res.status(404).json({ message: "Todo not exists" });
  todo.title = body.title;
  todo.completed = body.completed;
  res.send(todo);
});

// Delete

app.delete("/todos/:id", (req, res) => {
  const id = req.params.id;
  const todoIndex = todos.findIndex((todo) => todo.id === id);
  if (todoIndex < 0) {
    return res.status(404).json({ message: "Todo not exists" });
  }
  todos.splice(todoIndex, 1);
  res.status(204).send();
});



app.listen(PORT, () => {
  console.log(`Server running in port ${PORT}`);
});
