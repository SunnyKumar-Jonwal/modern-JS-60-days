// A complete, persistent /notes CRUD API
// Run with: node day-58/examples/server.js

const express = require('express');
const notesRouter = require('./routes/notesRouter');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/notes', notesRouter);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
