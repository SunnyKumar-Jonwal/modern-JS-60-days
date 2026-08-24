# Day 14: Higher-Order Functions — filter & reduce

**Module:** 2 — Arrays, Objects, Closures, ES6+
**Environment:** Node

## Explanation

### filter — keep only what matches

`filter` builds a new array containing only the elements where your callback
returns `true`:
```js
const numbers = [1, 2, 3, 4, 5, 6];
const evens = numbers.filter((n) => n % 2 === 0); // [2, 4, 6]
```
Like `map`, `filter` never mutates the original and always returns a new
array — but the new array can be **shorter** than the original (or empty).

### reduce — combine everything into one value

`reduce` is the most general of the three: it walks the array and
"accumulates" a single result, using a callback that receives the running
total (**accumulator**) and the current element:
```js
const total = [1, 2, 3, 4].reduce((accumulator, current) => accumulator + current, 0);
// 0 is the starting value for accumulator; total is 10
```
`reduce(callback, initialValue)` — always pass the initial value explicitly;
omitting it uses the first array element instead, which is a common source of
subtle bugs on empty or single-item arrays.

`reduce` can build *any* shape of result, not just a number — an object, a
new array, a string:
```js
const wordCounts = ['a', 'b', 'a', 'c', 'b', 'a'].reduce((counts, word) => {
  counts[word] = (counts[word] || 0) + 1;
  return counts;
}, {});
// { a: 3, b: 2, c: 1 }
```

### Chaining

Because `map`/`filter`/`reduce` each return a new value, you can chain them:
```js
const total = products
  .filter((p) => p.inStock)
  .map((p) => p.price)
  .reduce((sum, price) => sum + price, 0);
```
This chain — filter what you want, transform it, combine it — is one of the
most common patterns in real JavaScript code, and exactly what the Day 20
mini-project builds on.

## Worked Example

See [`examples/filter-reduce.js`](examples/filter-reduce.js). Run it with:

```bash
node day-14/examples/filter-reduce.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **filter basics** — given an array of numbers, filter out everything
   below 10.
2. **reduce a sum** — given an array of prices, use `reduce` to compute the
   total, with an explicit initial value of `0`.
3. **reduce to an object** — given an array of words, use `reduce` to build a
   word-count object like the example.
4. **filter + map chain** — given an array of `{ name, inStock, price }`
   objects, filter to only in-stock items, then map to just their names.
5. **Stretch: filter + map + reduce chain** — given the same product array,
   compute the total price of only the in-stock items in a single chain.

## Common Gotchas

- **Forgetting `reduce`'s initial value.** `arr.reduce((a, b) => a + b)`
  without a second argument uses `arr[0]` as the starting accumulator and
  starts iterating from index 1 — this crashes with a `TypeError` on an empty
  array (`Reduce of empty array with no initial value`). Always pass one.
- **Forgetting to `return` inside `reduce`'s callback** — since the callback's
  return value becomes the *next* accumulator, a missing `return` silently
  makes everything after the first iteration `undefined`.
- **`filter`'s callback must return a boolean-ish value** — returning
  something else (like the element itself) works by truthy/falsy coercion,
  but is easy to get subtly wrong; be explicit (`n % 2 === 0`, not just
  `n % 2`, which filters out only when the remainder is falsy, i.e. `0`).

## Solutions

See `solutions/` after attempting the exercises yourself.
