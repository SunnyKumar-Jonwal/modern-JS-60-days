// Day 58 Exercises
// Run with: node day-58/exercises/server.js

const express = require('express');
// TODO: const contactsRouter = require('./routes/contactsRouter');

const app = express();
const PORT = 3005;

// 3. Wire it up
// TODO: app.use(express.json());
// TODO: app.use('/contacts', contactsRouter);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
