const express = require('express');

const router = express.Router();

const books = [
  { id: 1, title: 'Dune' },
  { id: 2, title: 'Foundation' },
  { id: 3, title: 'Neuromancer' },
];

router.get('/', (req, res) => {
  res.json(books);
});

router.get('/:id', (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    res.status(404).json({ error: 'Book not found' });
    return;
  }
  res.json(book);
});

module.exports = router;
