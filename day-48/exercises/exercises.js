// Day 48 Exercises — each function below has a planted bug.
// Debug with: node --inspect-brk day-48/exercises/exercises.js
// (attach via chrome://inspect or your editor), stepping through each one
// before reading solutions/.

// 1. Step through sumEvens — should sum only even numbers.
function sumEvens(numbers) {
  return numbers.filter((n) => n % 2).reduce((sum, n) => sum + n, 0); // bug: keeps ODD numbers
}

// 2. Step through findUserById — should return a user object or undefined.
function findUserById(users, id) {
  const user = users.find((u) => u.id === id);
  return user.name ? user : undefined; // bug: crashes when user is undefined
}

// 3. Inspect scope in groupByCategory — items should accumulate per group.
function groupByCategory(items) {
  const groups = {};
  items.forEach((item) => {
    groups[item.category] = [item]; // bug: overwrites instead of appending
  });
  return groups;
}

// 4. Watch an async value with debugger — should return the first fetched user.
function fetchUser(id) {
  return new Promise((resolve) => setTimeout(() => resolve({ id, name: `User${id}` }), 20));
}
async function loadFirstUser(ids) {
  let firstUser;
  ids.forEach(async (id) => {
    // eslint-disable-next-line no-debugger -- intentional teaching aid for this lesson
    debugger; // breakpoint AFTER the await below to see when this really runs
    firstUser = await fetchUser(id);
  });
  return firstUser; // bug: forEach doesn't wait for async callbacks
}

console.log('sumEvens([1,2,3,4,5,6]):', sumEvens([1, 2, 3, 4, 5, 6])); // expect 12

const users = [{ id: 1, name: 'Ada' }, { id: 2, name: 'Grace' }];
try {
  console.log('findUserById(users, 99):', findUserById(users, 99));
} catch (error) {
  console.error('findUserById crashed:', error.message);
}

const items = [
  { category: 'fruit', name: 'apple' },
  { category: 'fruit', name: 'banana' },
  { category: 'veg', name: 'carrot' },
];
console.log('groupByCategory:', groupByCategory(items));

loadFirstUser([1, 2, 3]).then((result) => {
  console.log('loadFirstUser result:', result); // expect a user object, watch what actually comes back
});
