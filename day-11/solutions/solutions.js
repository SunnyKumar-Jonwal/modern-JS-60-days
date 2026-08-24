// Day 11 Solutions
// Run with: node day-11/solutions/solutions.js

// 1. Build and modify
function buildAndModify() {
  const list = [];
  list.push('a');
  list.push('b');
  list.push('c');
  console.log('after 3 pushes:', list);
  list.pop();
  console.log('after pop:', list);
}

// 2. Slice vs splice
function sliceVsSplice() {
  const items = ['a', 'b', 'c', 'd', 'e'];
  const middleCopy = items.slice(1, 4);
  console.log('slice result:', middleCopy, '| items unchanged:', items);

  const removed = items.splice(1, 3);
  console.log('splice removed:', removed, '| items now:', items);
}

// 3. Sort surprise
function sortSurprise() {
  const messy = [10, 1, 21, 2];
  console.log('string-order sort:', messy.slice().sort());
  console.log('numeric sort:', messy.slice().sort((a, b) => a - b));
}

// 4. Search
function searchArray() {
  const words = ['sun', 'moon', 'star'];
  console.log('includes("moon"):', words.includes('moon'));
  console.log('indexOf("star"):', words.indexOf('star'));
}

// 5. Stretch: array of objects
function findByName(people, targetName) {
  for (const person of people) {
    if (person.name === targetName) {
      return person;
    }
  }
  return undefined;
}

buildAndModify();
sliceVsSplice();
sortSurprise();
searchArray();
const people = [{ name: 'Ada', age: 30 }, { name: 'Grace', age: 40 }];
console.log('findByName:', findByName(people, 'Grace'));
