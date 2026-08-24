const express = require('express');
const store = require('../store');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(store.readAll());
});

router.get('/:id', (req, res) => {
  const note = store.getById(Number(req.params.id));
  if (!note) {
    res.status(404).json({ error: 'Note not found' });
    return;
  }
  res.json(note);
});

router.post('/', (req, res) => {
  if (!req.body.text) {
    res.status(400).json({ error: 'text is required' });
    return;
  }
  const newNote = store.addItem({ text: req.body.text });
  res.status(201).json(newNote);
});

router.put('/:id', (req, res) => {
  const updated = store.updateItem(Number(req.params.id), { text: req.body.text });
  if (!updated) {
    res.status(404).json({ error: 'Note not found' });
    return;
  }
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const removed = store.removeItem(Number(req.params.id));
  if (!removed) {
    res.status(404).json({ error: 'Note not found' });
    return;
  }
  res.sendStatus(204);
});

module.exports = router;
