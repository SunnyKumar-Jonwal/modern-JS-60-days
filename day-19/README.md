# Day 19: Spread & Rest, ES Modules

**Module:** 2 — Arrays, Objects, Closures, ES6+
**Environment:** Node

## Explanation

Spread (`...`) and rest (`...`) use the **same three dots**, but do opposite
jobs depending on context — spread *expands* a collection, rest *collects*
into one.

### Spread — expanding

**Arrays:**
```js
const nums = [1, 2, 3];
const copy = [...nums];          // a new, shallow copy
const combined = [...nums, 4, 5]; // [1, 2, 3, 4, 5]
console.log(...nums);             // spreads as separate function arguments: 1 2 3
```

**Objects:**
```js
const base = { a: 1, b: 2 };
const merged = { ...base, c: 3 };       // { a: 1, b: 2, c: 3 }
const overridden = { ...base, a: 99 };  // later keys win: { a: 99, b: 2 }
```
Spread on objects/arrays makes a **shallow copy** — nested objects/arrays
inside are still shared by reference. This is the standard, modern way to
avoid mutating the original when you want an "updated copy" (very relevant
once frameworks like React enter the picture after this course).

### Rest — collecting

**Function parameters** — gather any number of remaining arguments into a
real array:
```js
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
sum(1, 2, 3, 4); // 10 — numbers is [1, 2, 3, 4]
```
This is the modern replacement for the old `arguments` object (Day 17) — an
actual array, with all of `map`/`filter`/`reduce` available.

**Destructuring** — gather "everything else" into a variable:
```js
const [first, ...rest] = [1, 2, 3, 4]; // first = 1, rest = [2, 3, 4]
const { id, ...otherFields } = { id: 1, name: 'Ada', age: 30 };
// otherFields = { name: 'Ada', age: 30 }
```

### ES Modules — a first look

So far every file has been standalone. **ES Modules** let you split code
across files and share values between them with `export`/`import`:

```js
// math.mjs
export function add(a, b) {
  return a + b;
}
export const PI = 3.14159;

// main.mjs
import { add, PI } from './math.mjs';
console.log(add(2, 3), PI);
```

Node needs to know a file is a module — either name it `.mjs`, or set
`"type": "module"` in the nearest `package.json`. Everything else in this
course uses plain CommonJS-style scripts (no import/export) to keep focus on
the language itself; full module system depth (including CommonJS/Node's
`require`) comes in Module 6.

## Worked Example

See [`examples/spread-rest.js`](examples/spread-rest.js) for spread/rest, and
[`examples/modules/`](examples/modules/) for a minimal ES module pair. Run
them with:

```bash
node day-19/examples/spread-rest.js
node day-19/examples/modules/main.mjs
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Copy and combine arrays** — given two arrays, use spread to build a copy
   of the first and a combined array of both.
2. **Merge objects** — given a `defaults` object and a `userOptions` object,
   use spread to build a merged options object where `userOptions` wins on
   conflicts.
3. **Rest parameters** — write `multiplyAll(...numbers)` that multiplies any
   number of arguments together.
4. **Rest in destructuring** — given an array of scores, destructure the
   highest-priority first score and collect "the rest" into their own array.
5. **Stretch: mini ES module** — in
   [`exercises/modules/`](exercises/modules/), create a `values.mjs` that
   exports a constant and a function, and a `use-values.mjs` that imports and
   uses both; run the second file with `node`.

## Common Gotchas

- **Spread copies are shallow.** `{ ...obj }` copies top-level keys, but a
  nested object inside is still the *same* nested object in both copies —
  mutating it through one copy affects the other.
- **Rest parameters must be last** in a parameter list —
  `function f(...rest, last)` is a syntax error. Only one rest parameter is
  allowed, and it has to come at the end.
- **Object spread key order matters for overrides**: `{ ...defaults,
  ...userOptions }` lets user options win; swapping the order flips who
  wins. Put whichever should take priority last.

## Solutions

See `solutions/` after attempting the exercises yourself.
