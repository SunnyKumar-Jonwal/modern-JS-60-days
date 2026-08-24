// Day 56 Exercises — a REST /tasks resource
// Run with: node day-56/exercises/server.js

const express = require('express');

const app = express();
const PORT = 3004;
app.use(express.json());

let tasks = [
  { id: 1, title: 'Write lesson', done: false },
  { id: 2, title: 'Review PR', done: true },
];
let nextId = 3;

// 1. GET /tasks and GET /tasks/:id
app.get('/tasks', (req, res) => {
  // TODO
});
app.get('/tasks/:id', (req, res) => {
  // TODO: 404 if missing
});

// 2. POST /tasks
app.post('/tasks', (req, res) => {
  // TODO: 400 if no title, else create + 201
});

// 3. PUT /tasks/:id
app.put('/tasks/:id', (req, res) => {
  // TODO: 404 if missing, else update fields + 200
});

// 4. DELETE /tasks/:id
app.delete('/tasks/:id', (req, res) => {
  // TODO: 404 if missing, else remove + 204
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
