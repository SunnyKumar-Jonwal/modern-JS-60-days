// Run with: node day-57/exercises/demo.js

const { readAll, addNote, removeNote, updateNote } = require('./store');

console.log('before:', readAll());

const note = addNote('Buy milk');
console.log('added:', note);
console.log('after add:', readAll());

if (note) {
  const updated = updateNote(note.id, 'Buy oat milk');
  console.log('updated:', updated);

  removeNote(note.id);
  console.log('after remove:', readAll());
}
