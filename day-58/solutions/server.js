// Day 58 Solutions
// Run with: node day-58/solutions/server.js

const express = require('express');
const contactsRouter = require('./routes/contactsRouter');

const app = express();
const PORT = 3005;

app.use(express.json());
app.use('/contacts', contactsRouter);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
