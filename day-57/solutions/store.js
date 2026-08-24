const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'data.json');

function readAll() {
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  try {
    return JSON.parse(raw);
  } catch (error) {
    console.error('Corrupted data file, starting fresh:', error.message);
    return [];
  }
}

function writeAll(items) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2));
}

function nextId(items) {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}

function addNote(text) {
  const items = readAll();
  const newNote = { id: nextId(items), text };
  items.push(newNote);
  writeAll(items);
  return newNote;
}

function removeNote(id) {
  const items = readAll();
  writeAll(items.filter((item) => item.id !== id));
}

function updateNote(id, newText) {
  const items = readAll();
  const note = items.find((item) => item.id === id);
  if (!note) {
    return null;
  }
  note.text = newText;
  writeAll(items);
  return note;
}

module.exports = { readAll, writeAll, addNote, removeNote, updateNote };
