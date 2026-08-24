// Day 54 Exercises
// Run with: node day-54/exercises/server.js
// Then try /users, /users/me, /users/1, and /api/greet?name=...

const express = require('express');

const app = express();
const PORT = 3002;

// 3. Mount the router
// TODO: const usersRouter = require('./usersRouter');
// TODO: app.use('/users', usersRouter);

// 4. A query string route
app.get('/api/greet', (req, res) => {
  // TODO: res.json({ greeting: `Hello, ${req.query.name || 'stranger'}!` })
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
