// Day 55 Solutions
// Run with: node day-55/solutions/server.js

const express = require('express');

const app = express();
const PORT = 3003;

function logger(req, res, next) {
  console.log(`${req.method} ${req.path}`);
  next();
}
app.use(logger);

app.use(express.json());

app.post('/echo', (req, res) => {
  res.json({ youSent: req.body });
});

const items = [{ id: 1, name: 'Widget' }];

function requireName(req, res, next) {
  if (!req.body || !req.body.name) {
    res.status(400).json({ error: 'name is required' });
    return;
  }
  next();
}

app.post('/items', requireName, (req, res) => {
  const newItem = { id: items.length + 1, name: req.body.name };
  items.push(newItem);
  res.status(201).json(newItem);
});

app.get('/items/:id', (req, res) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) {
    res.status(404).json({ error: 'Item not found' });
    return;
  }
  res.json(item);
});

app.get('/boom', () => {
  throw new Error('deliberate crash for the error handler demo');
});

app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  console.error('Error handler caught:', err.message);
  res.status(500).json({ error: 'Something went wrong' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
