const express = require('express');
const store = require('../store');

const router = express.Router();

// Registered BEFORE '/:id' so 'search' isn't swallowed as an id (Day 54 gotcha)
router.get('/search', (req, res) => {
  const term = (req.query.name || '').toLowerCase();
  const results = store.readAll().filter((contact) => contact.name.toLowerCase().includes(term));
  res.json(results);
});

router.get('/', (req, res) => {
  res.json(store.readAll());
});

router.get('/:id', (req, res) => {
  const contact = store.getById(Number(req.params.id));
  if (!contact) {
    res.status(404).json({ error: 'Contact not found' });
    return;
  }
  res.json(contact);
});

router.post('/', (req, res) => {
  if (!req.body.name || !req.body.email) {
    res.status(400).json({ error: 'name and email are required' });
    return;
  }
  const newContact = store.addItem({ name: req.body.name, email: req.body.email });
  res.status(201).json(newContact);
});

router.put('/:id', (req, res) => {
  const existing = store.getById(Number(req.params.id));
  if (!existing) {
    res.status(404).json({ error: 'Contact not found' });
    return;
  }
  const updated = store.updateItem(Number(req.params.id), {
    name: req.body.name !== undefined ? req.body.name : existing.name,
    email: req.body.email !== undefined ? req.body.email : existing.email,
  });
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const removed = store.removeItem(Number(req.params.id));
  if (!removed) {
    res.status(404).json({ error: 'Contact not found' });
    return;
  }
  res.sendStatus(204);
});

module.exports = router;
