// Day 56 Solutions — a REST /tasks resource
// Run with: node day-56/solutions/server.js

const express = require('express');

const app = express();
const PORT = 3004;
app.use(express.json());

let tasks = [
  { id: 1, title: 'Write lesson', done: false },
  { id: 2, title: 'Review PR', done: true },
];
let nextId = 3;

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.get('/tasks/:id', (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  res.json(task);
});

app.post('/tasks', (req, res) => {
  if (!req.body.title) {
    res.status(400).json({ error: 'title is required' });
    return;
  }
  const newTask = { id: nextId, title: req.body.title, done: false };
  nextId += 1;
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.put('/tasks/:id', (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  if (req.body.title !== undefined) task.title = req.body.title;
  if (req.body.done !== undefined) task.done = req.body.done;
  res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
  const exists = tasks.some((t) => t.id === Number(req.params.id));
  if (!exists) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  tasks = tasks.filter((t) => t.id !== Number(req.params.id));
  res.sendStatus(204);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
