// Day 57 Exercises — a JSON file store for notes
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'data.json');

function readAll() {
  // TODO: return [] if the file doesn't exist; otherwise read + JSON.parse it
  // 5. Stretch: if JSON.parse throws (corrupted file), catch it and return []
}

function writeAll(items) {
  // TODO: fs.writeFileSync the JSON.stringify'd items (pretty-printed)
}

function addNote(text) {
  // TODO: read all, push { id, text } with an auto-incrementing id,
  // write all, return the new note
}

function removeNote(id) {
  // TODO: read all, filter out the matching id, write all
}

function updateNote(id, newText) {
  // TODO: read all, find the note, update its text, write all, return it
  // (or return null if not found)
}

module.exports = { readAll, writeAll, addNote, removeNote, updateNote };
