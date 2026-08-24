const express = require('express');
const store = require('../store');

const router = express.Router();

// 5. Stretch: register BEFORE '/:id' — see Day 54's routing-order gotcha
router.get('/search', (req, res) => {
  // TODO: filter store.readAll() by name containing req.query.name
  // (case-insensitive), res.json the results
});

// 2. All five REST routes
router.get('/', (req, res) => {
  // TODO
});

router.get('/:id', (req, res) => {
  // TODO: 404 if missing
});

router.post('/', (req, res) => {
  // 4. Validate on create
  // TODO: 400 if name or email missing, else store.addItem + 201
});

router.put('/:id', (req, res) => {
  // 4. Validate on update (keep existing values if a field is omitted)
  // TODO: 404 if missing, else store.updateItem + 200
});

router.delete('/:id', (req, res) => {
  // TODO: 404 if missing, else store.removeItem + 204
});

module.exports = router;
