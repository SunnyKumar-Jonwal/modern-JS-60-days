// A REST-conventional /books resource (in-memory — persistence is Day 57)
// Run with: node day-56/examples/server.js

const express = require('express');

const app = express();
const PORT = 3000;
app.use(express.json());

let books = [
  { id: 1, title: 'Dune', author: 'Frank Herbert' },
  { id: 2, title: 'Foundation', author: 'Isaac Asimov' },
];
let nextId = 3;

app.get('/books', (req, res) => {
  res.json(books);
});

app.get('/books/:id', (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    res.status(404).json({ error: 'Book not found' });
    return;
  }
  res.json(book);
});

app.post('/books', (req, res) => {
  if (!req.body.title) {
    res.status(400).json({ error: 'title is required' });
    return;
  }
  const newBook = { id: nextId, title: req.body.title, author: req.body.author || 'Unknown' };
  nextId += 1;
  books.push(newBook);
  res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    res.status(404).json({ error: 'Book not found' });
    return;
  }
  book.title = req.body.title || book.title;
  book.author = req.body.author || book.author;
  res.json(book);
});

app.delete('/books/:id', (req, res) => {
  const exists = books.some((b) => b.id === Number(req.params.id));
  if (!exists) {
    res.status(404).json({ error: 'Book not found' });
    return;
  }
  books = books.filter((b) => b.id !== Number(req.params.id));
  res.sendStatus(204);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
