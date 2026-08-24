const express = require('express');
const store = require('../store');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(store.readAll());
});

// Registered BEFORE '/:id' so 'toggle' isn't treated as an :id (Day 54 gotcha)
router.patch('/:id/toggle', (req, res) => {
  const existing = store.getById(Number(req.params.id));
  if (!existing) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  const updated = store.updateItem(Number(req.params.id), { done: !existing.done });
  res.json(updated);
});

router.get('/:id', (req, res) => {
  const task = store.getById(Number(req.params.id));
  if (!task) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  res.json(task);
});

router.post('/', (req, res) => {
  if (!req.body.title) {
    res.status(400).json({ error: 'title is required' });
    return;
  }
  const newTask = store.addItem({ title: req.body.title, done: false });
  res.status(201).json(newTask);
});

router.put('/:id', (req, res) => {
  const existing = store.getById(Number(req.params.id));
  if (!existing) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  const updated = store.updateItem(Number(req.params.id), {
    title: req.body.title !== undefined ? req.body.title : existing.title,
    done: req.body.done !== undefined ? req.body.done : existing.done,
  });
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const removed = store.removeItem(Number(req.params.id));
  if (!removed) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  res.sendStatus(204);
});

module.exports = router;
