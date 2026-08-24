// Day 48 Solutions — the same four functions, bugs fixed.
// Run with: node day-48/solutions/exercises.js

// 1. Fixed: keep numbers where the remainder IS zero.
function sumEvens(numbers) {
  return numbers.filter((n) => n % 2 === 0).reduce((sum, n) => sum + n, 0);
}

// 2. Fixed: return the user (or undefined) directly, no crash either way.
function findUserById(users, id) {
  return users.find((u) => u.id === id);
}

// 3. Fixed: push onto the existing group instead of overwriting it.
function groupByCategory(items) {
  const groups = {};
  items.forEach((item) => {
    if (!groups[item.category]) {
      groups[item.category] = [];
    }
    groups[item.category].push(item);
  });
  return groups;
}

// 4. Fixed: use a real for...of loop so await actually pauses the outer function.
function fetchUser(id) {
  return new Promise((resolve) => setTimeout(() => resolve({ id, name: `User${id}` }), 20));
}
async function loadFirstUser(ids) {
  for (const id of ids) {
    const user = await fetchUser(id);
    return user; // returns as soon as the first one resolves
  }
  return undefined;
}

console.log('sumEvens([1,2,3,4,5,6]):', sumEvens([1, 2, 3, 4, 5, 6]));

const users = [{ id: 1, name: 'Ada' }, { id: 2, name: 'Grace' }];
console.log('findUserById(users, 99):', findUserById(users, 99));
console.log('findUserById(users, 1):', findUserById(users, 1));

const items = [
  { category: 'fruit', name: 'apple' },
  { category: 'fruit', name: 'banana' },
  { category: 'veg', name: 'carrot' },
];
console.log('groupByCategory:', groupByCategory(items));

loadFirstUser([1, 2, 3]).then((result) => {
  console.log('loadFirstUser result:', result);
});

module.exports = { sumEvens, findUserById, groupByCategory, loadFirstUser };
