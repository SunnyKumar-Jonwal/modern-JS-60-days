const express = require('express');

const router = express.Router();

const users = [
  { id: 1, name: 'Ada' },
  { id: 2, name: 'Grace' },
];

router.get('/', (req, res) => {
  res.json(users);
});

// Registered BEFORE /:id — a fixed route must come first, or :id swallows it.
router.get('/me', (req, res) => {
  res.json({ id: 0, name: 'Current User (placeholder)' });
});

router.get('/:id', (req, res) => {
  res.json({ requestedId: req.params.id });
});

module.exports = router;
