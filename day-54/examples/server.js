// Routing: params, query strings, and express.Router
// Run with: node day-54/examples/server.js
// Then try /books, /books/2, and /search?q=dune&page=2

const express = require('express');
const booksRouter = require('./booksRouter');

const app = express();
const PORT = 3000;

app.use('/books', booksRouter);

app.get('/search', (req, res) => {
  res.json({ term: req.query.q, page: req.query.page });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
