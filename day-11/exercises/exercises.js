// Day 11 Exercises
// Fill in each TODO, then run: node day-11/exercises/exercises.js

// 1. Build and modify
function buildAndModify() {
  // TODO: start with an empty array, push 3 items, pop one, log at each step
}

// 2. Slice vs splice
function sliceVsSplice() {
  const items = ['a', 'b', 'c', 'd', 'e'];
  // TODO: slice out the middle 3 (index 1-3) into a new array (log both,
  // items should be unchanged), then splice the middle 3 out of items itself
}

// 3. Sort surprise
function sortSurprise() {
  const messy = [10, 1, 21, 2];
  // TODO: log messy.slice().sort() (surprising string-order result), then
  // log messy.slice().sort() with a numeric compare function
}

// 4. Search
function searchArray() {
  const words = ['sun', 'moon', 'star'];
  // TODO: check includes('moon') and indexOf('star'), log both
}

// 5. Stretch: array of objects
function findByName(people, targetName) {
  // TODO: use for...of to find and return the object whose name === targetName
}

buildAndModify();
sliceVsSplice();
sortSurprise();
searchArray();
const people = [{ name: 'Ada', age: 30 }, { name: 'Grace', age: 40 }];
console.log('findByName:', findByName(people, 'Grace'));
