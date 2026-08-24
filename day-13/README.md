# Day 13: Higher-Order Functions — forEach & map

**Module:** 2 — Arrays, Objects, Closures, ES6+
**Environment:** Node

## Explanation

> A note on syntax: examples below use arrow functions (`(x) => x * 2`) as
> callbacks, since that's how you'll see `map`/`forEach` written in almost all
> real code. Arrow functions get their own full lesson on Day 17 — for now,
> just read `(param) => expression` as "a small function that takes `param`
> and returns `expression`."

A **higher-order function** is a function that takes another function as an
argument (or returns one). Array methods like `forEach` and `map` are
higher-order functions — you pass them a **callback** that runs once per
element.

### forEach — do something with each element

```js
[1, 2, 3].forEach((num) => {
  console.log(num * 2);
});
```
`forEach` **always returns `undefined`**. Use it purely for side effects
(logging, pushing into an outside array, etc.) — never for producing a new
array from it.

### map — transform each element into a new array

```js
const doubled = [1, 2, 3].map((num) => num * 2);
// doubled is [2, 4, 6] — a brand-new array; the original is untouched
```
`map` is the tool when you want **one new value per original value**, in the
same order, same length. This is the pattern you'll reach for constantly once
this becomes second nature.

### The callback's three arguments

Both methods call your callback with `(element, index, array)` — most of the
time you only need `element`, but the index is there when you need it:
```js
['a', 'b', 'c'].forEach((letter, index) => {
  console.log(index, letter);
});
```

### forEach vs. a for loop vs. map

- Reach for a `for`/`for...of` loop when you need `break`/`continue`, or
  aren't iterating an array at all.
- Reach for `forEach` when you're iterating an array purely for side effects
  and don't need early exit.
- Reach for `map` when you want a **new array** of transformed values.

## Worked Example

See [`examples/higher-order-functions.js`](examples/higher-order-functions.js).
Run it with:

```bash
node day-13/examples/higher-order-functions.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **forEach basics** — given an array of names, use `forEach` to log a
   greeting for each.
2. **map basics** — given an array of numbers, use `map` to build a new array
   of their squares; log both arrays to show the original is unchanged.
3. **map with index** — given an array of strings, use `map` with the index
   argument to build `"0: apple"`, `"1: banana"`, etc.
4. **map over objects** — given an array of `{ name, price }` objects, use
   `map` to build a new array of just the `name` strings.
5. **Stretch: forEach's return trap** — try to "build a new array" using
   `forEach`'s return value directly (i.e. `const result = arr.forEach(...)`)
   and log what you get; explain in a comment why this doesn't work like
   `map`.

## Common Gotchas

- **`forEach` returns `undefined`, always.** Trying to capture its "result"
  (`const x = arr.forEach(...)`) is a very common beginner mistake — `x` will
  just be `undefined`. If you want a new array, that's what `map` is for.
- **`map` always returns an array the same length as the original**, even if
  you don't use the value in some branches (it'll be `undefined` there). If
  you need to also *remove* some elements, that's `filter` — Day 14.
- **Neither `forEach` nor `map` mutate the original array** by themselves —
  but the callback function *can* mutate elements if they're objects/arrays,
  since it receives references, not copies.

## Solutions

See `solutions/` after attempting the exercises yourself.
