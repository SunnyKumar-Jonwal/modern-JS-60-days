// Day 12 Exercises
// Fill in each TODO, then run: node day-12/exercises/exercises.js

// 1. Build and access
function buildAndAccess() {
  // TODO: create a book object { title, author, year }, log title with dot
  // notation and author with bracket notation via a variable key
}

// 2. Update and delete
function updateAndDelete() {
  const book = { title: 'Dune', author: 'Frank Herbert', year: 1965 };
  // TODO: add pages, update year, delete pages, logging after each step
}

// 3. in vs hasOwnProperty
function inVsHasOwnProperty() {
  const obj = { a: 1 };
  // TODO: log 'toString' in obj vs obj.hasOwnProperty('toString')
}

// 4. Object.keys/values/entries
function inspectScores() {
  const scores = { alice: 90, bob: 85, carol: 95 };
  // TODO: log Object.keys, Object.values, Object.entries of scores
}

// 5. Stretch: nested objects
function nestedUpdate() {
  const user = { address: { city: 'Old City', zip: '00000' } };
  // TODO: read user.address.city, then update it to 'New City', log both states
}

buildAndAccess();
updateAndDelete();
inVsHasOwnProperty();
inspectScores();
nestedUpdate();
