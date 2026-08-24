// req/res in depth, status codes, middleware, express.json()
// Run with: node day-55/examples/server.js
// Try: curl -X POST http://localhost:3000/echo -H "Content-Type: application/json" -d "{\"hello\":\"world\"}"

const express = require('express');

const app = express();
const PORT = 3000;

function logger(req, res, next) {
  console.log(`${req.method} ${req.path}`);
  next();
}
app.use(logger);

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Day 55 server running');
});

app.post('/echo', (req, res) => {
  res.json({ youSent: req.body });
});

const items = [{ id: 1, name: 'Widget' }];

app.post('/items', (req, res) => {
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
