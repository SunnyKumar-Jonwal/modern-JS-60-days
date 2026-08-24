// Day 55 Exercises
// Run with: node day-55/exercises/server.js

const express = require('express');

const app = express();
const PORT = 3003;

// 1. Logging middleware
function logger(req, res, next) {
  // TODO: log `${req.method} ${req.path}`, then call next()
}
app.use(logger);

app.use(express.json());

// 2. express.json() + req.body
app.post('/echo', (req, res) => {
  // TODO: res.json({ youSent: req.body })
});

const items = [{ id: 1, name: 'Widget' }];

// 4. Route-specific middleware
function requireName(req, res, next) {
  // TODO: if req.body.name is missing, res.status(400).json({ error: ... })
  // and DON'T call next(); otherwise call next()
}

// 3. Status codes
app.post('/items', requireName, (req, res) => {
  // TODO: create a new item, res.status(201).json(newItem)
});

app.get('/items/:id', (req, res) => {
  // TODO: find the item, res.status(404).json({...}) if missing, else res.json(item)
});

// 5. Stretch: error-handling middleware
app.get('/boom', () => {
  throw new Error('deliberate crash for the error handler demo');
});
// TODO: app.use((err, req, res, next) => { ... res.status(500)... })

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
