// Day 54 Solutions
// Run with: node day-54/solutions/server.js

const express = require('express');
const usersRouter = require('./usersRouter');

const app = express();
const PORT = 3002;

app.use('/users', usersRouter);

app.get('/api/greet', (req, res) => {
  res.json({ greeting: `Hello, ${req.query.name || 'stranger'}!` });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
