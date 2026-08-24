// Run with: node day-57/solutions/demo.js

const fs = require('fs');
const path = require('path');
const { readAll, addNote, removeNote, updateNote } = require('./store');

console.log('before:', readAll());

const note = addNote('Buy milk');
console.log('added:', note);
console.log('after add:', readAll());

const updated = updateNote(note.id, 'Buy oat milk');
console.log('updated:', updated);

removeNote(note.id);
console.log('after remove:', readAll());

// 5. Stretch: corrupted file handling
const dataFile = path.join(__dirname, 'data.json');
fs.writeFileSync(dataFile, '{ this is not valid JSON');
console.log('after corrupting the file, readAll() still returns:', readAll());
