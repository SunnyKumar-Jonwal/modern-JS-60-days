// Day 58 Exercises — store layer for /contacts { id, name, email }
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'data.json');

function readAll() {
  // TODO: same pattern as Day 57 — [] if missing, catch corrupted JSON
}

function writeAll(items) {
  // TODO
}

function getById(id) {
  // TODO
}

function addItem(fields) {
  // TODO: auto-increment id, push, write, return the new item
}

function updateItem(id, fields) {
  // TODO: find by id, Object.assign the new fields onto it, write, return
  // it (or null if not found)
}

function removeItem(id) {
  // TODO: filter it out, write, return true/false for whether it existed
}

module.exports = { readAll, writeAll, getById, addItem, updateItem, removeItem };
