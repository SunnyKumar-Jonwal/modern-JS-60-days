// Capstone backend — Task Manager REST API + serves the frontend (Day 60)
// Run with: node day-59/capstone/server/server.js
// Then open http://localhost:3000 (once Day 60's client/ exists)

const path = require('path');
const express = require('express');
const tasksRouter = require('./routes/tasksRouter');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/tasks', tasksRouter);
app.use(express.static(path.join(__dirname, '..', 'client')));

app.listen(PORT, () => {
  console.log(`Task Manager running at http://localhost:${PORT}`);
});
