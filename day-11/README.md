# Day 11: Arrays Deep Dive

**Module:** 2 — Arrays, Objects, Closures, ES6+
**Environment:** Node

## Explanation

An array is an ordered, indexed list of values (any mix of types). Indexes
start at `0`.

```js
const fruits = ['apple', 'banana', 'cherry'];
fruits[0];        // 'apple'
fruits.length;     // 3
```

### Mutating methods (change the array in place)

- `push(item)` / `pop()` — add/remove at the **end**
- `unshift(item)` / `shift()` — add/remove at the **start**
- `splice(start, deleteCount, ...items)` — remove and/or insert anywhere
- `sort(compareFn)` — sorts **in place**; without a compare function it sorts
  as strings, which surprises people on numbers (see Gotchas)
- `reverse()` — reverses in place

### Non-mutating methods (return a new array/value, leave original alone)

- `slice(start, end)` — extract a portion (end is exclusive)
- `concat(otherArray)` — combine arrays into a new one
- `join(separator)` — turn into a string
- `indexOf(item)` / `includes(item)` — search
- `.length` combined with bracket access lets you read without mutating

Knowing which methods mutate and which don't matters a lot once you start
passing arrays around functions (Day 15+, and especially once React-style
thinking enters the picture after this course).

### Arrays of objects

Very common in real code — a list of records:
```js
const users = [
  { name: 'Ada', age: 30 },
  { name: 'Grace', age: 40 },
];
```
Day 13–14 (map/filter/reduce) are where this pattern really pays off.

## Worked Example

See [`examples/arrays.js`](examples/arrays.js). Run it with:

```bash
node day-11/examples/arrays.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Build and modify** — start with an empty array, `push` 3 items, `pop`
   one, log the result at each step.
2. **Slice vs. splice** — given a 5-item array, use `slice` to get a copy of
   the middle 3 items (original unchanged), then use `splice` to actually
   remove the middle 3 from the original.
3. **Sort surprise** — sort `[10, 1, 21, 2]` with default `sort()` (log the
   wrong-looking result), then fix it with a compare function.
4. **Search** — given an array of strings, use `includes` and `indexOf` to
   check for a value and find its position.
5. **Stretch: array of objects** — given an array of `{ name, age }` objects,
   find the object with a specific name using a `for...of` loop (you'll redo
   this with `.find()` once we cover more array methods).

## Common Gotchas

- **`sort()` without a compare function sorts lexicographically (as strings)**
  — `[10, 1, 21, 2].sort()` gives `[1, 10, 2, 21]`, not numeric order. Always
  pass `(a, b) => a - b` for ascending numeric sort.
- **`sort()`, `reverse()`, `splice()`, `push()`, etc. mutate the original
  array.** If you need to keep the original untouched, use the non-mutating
  equivalent (`slice`, spread — Day 19) or copy first.
- **Arrays are objects** (Day 4) — copying an array variable copies the
  *reference*, not the data: `const b = a; b.push(1);` also changes `a`.

## Solutions

See `solutions/` after attempting the exercises yourself.
