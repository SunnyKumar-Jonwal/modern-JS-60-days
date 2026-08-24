// Day 12 Solutions
// Run with: node day-12/solutions/solutions.js

// 1. Build and access
function buildAndAccess() {
  const book = { title: 'Dune', author: 'Frank Herbert', year: 1965 };
  console.log('dot notation:', book.title);
  const key = 'author';
  console.log('bracket notation:', book[key]);
}

// 2. Update and delete
function updateAndDelete() {
  const book = { title: 'Dune', author: 'Frank Herbert', year: 1965 };
  book.pages = 412;
  console.log('after add:', book);
  book.year = 1966;
  console.log('after update:', book);
  delete book.pages;
  console.log('after delete:', book);
}

// 3. in vs hasOwnProperty
function inVsHasOwnProperty() {
  const obj = { a: 1 };
  console.log("'toString' in obj:", 'toString' in obj); // true — inherited
  // eslint-disable-next-line no-prototype-builtins -- fine for a plain object literal like this one
  console.log("obj.hasOwnProperty('toString'):", obj.hasOwnProperty('toString')); // false
}

// 4. Object.keys/values/entries
function inspectScores() {
  const scores = { alice: 90, bob: 85, carol: 95 };
  console.log('keys:', Object.keys(scores));
  console.log('values:', Object.values(scores));
  console.log('entries:', Object.entries(scores));
}

// 5. Stretch: nested objects
function nestedUpdate() {
  const user = { address: { city: 'Old City', zip: '00000' } };
  console.log('before:', user.address.city);
  user.address.city = 'New City';
  console.log('after:', user.address.city);
}

buildAndAccess();
updateAndDelete();
inVsHasOwnProperty();
inspectScores();
nestedUpdate();
