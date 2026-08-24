const express = require('express');

const router = express.Router();

const users = [
  { id: 1, name: 'Ada' },
  { id: 2, name: 'Grace' },
];

// 1. GET / — return `users` as JSON
router.get('/', (req, res) => {
  // TODO
});

// 5. Stretch: GET /me — a fixed route. Try moving this below the :id
// route (exercise 2) to see it get swallowed by :id instead.
router.get('/me', (req, res) => {
  res.json({ id: 0, name: 'Current User (placeholder)' });
});

// 2. GET /:id — return { requestedId: req.params.id }
router.get('/:id', (req, res) => {
  // TODO
});

module.exports = router;
