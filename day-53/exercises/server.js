// Day 53 Exercises
// Run with: node day-53/exercises/server.js
// Then check http://localhost:3001/ and /api/hello etc. in a browser or curl.

const express = require('express');

const app = express();
const PORT = 3001;

// 1. A minimal server
app.get('/', (req, res) => {
  // TODO: send the text 'Exercise server running'
});

// 2. A JSON route
app.get('/api/hello', (req, res) => {
  // TODO: res.json({ message: 'Hello, API!' })
});

// 3. A route with a fixed value
app.get('/api/random', (req, res) => {
  // TODO: res.json({ value: 42 })
});

// 5. Stretch: a 404 fallback (must be registered LAST)
// TODO: app.use((req, res) => { res.status(404).json({ error: 'Not found' }); });

// 4. Startup log
app.listen(PORT, () => {
  // TODO: log a clear startup message including PORT
});
