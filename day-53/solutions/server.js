// Day 53 Solutions
// Run with: node day-53/solutions/server.js

const express = require('express');

const app = express();
const PORT = 3001;

app.get('/', (req, res) => {
  res.send('Exercise server running');
});

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello, API!' });
});

app.get('/api/random', (req, res) => {
  res.json({ value: 42 });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
