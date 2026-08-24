# Day 45: Intro to Testing with Jest

**Module:** 5 — OOP, Testing, Tooling
**Environment:** Node

## Explanation

Every day so far, "verifying" your code has meant running it and eyeballing
the console output. That doesn't scale — and it doesn't stay true once you
change the code later. **Automated tests** are code that checks your code,
and can be re-run instantly, forever, to confirm nothing broke.

**Jest** is a popular JS testing framework — it's already installed in this
repo's `devDependencies` (`npm install` at the root, if you haven't already).

### Anatomy of a test file

Jest automatically finds and runs any file ending in `.test.js`:
```js
// math.js
function add(a, b) {
  return a + b;
}
module.exports = { add };

// math.test.js
const { add } = require('./math');

test('add sums two numbers', () => {
  expect(add(2, 3)).toBe(5);
});
```
- `test(description, fn)` — defines one test case. `describe(name, fn)` (not
  used above) groups related tests together, purely for organization/output
  readability.
- `expect(value)` — wraps a value so you can assert something about it.
- `.toBe(expected)` — a **matcher**: asserts strict equality (`===`).
  Different matchers exist for different kinds of checks (next section).

### Running tests

```bash
npx jest                 # run every *.test.js file found
npx jest math.test.js    # run just one file
npx jest --watch         # re-run automatically as files change
```
This course's root `package.json` has `"test": "jest"`, so `npm test` also
works from the repo root.

### Common matchers

```js
expect(2 + 2).toBe(4);                    // strict equality (primitives)
expect({ a: 1 }).toEqual({ a: 1 });       // deep equality (objects/arrays)
expect(null).toBeNull();
expect(undefined).toBeUndefined();
expect(true).toBeTruthy();
expect(0).toBeFalsy();
expect([1, 2, 3]).toContain(2);
expect(() => { throw new Error('bad'); }).toThrow('bad');
```
**`.toBe` vs. `.toEqual`**: `.toBe` is `Object.is`/`===` — for objects and
arrays this checks they're the *same reference*, which almost never matches
in a test (Day 12's gotcha, again). Use `.toEqual` to compare
contents/structure instead.

### What makes a good test

- **One behavior per test** — a focused `test()` with a clear description
  is easier to read *and* easier to debug when it fails.
- **Arrange, Act, Assert** — set up inputs, call the function, check the
  result — in that order, in most tests.
- **Test the edge cases, not just the happy path** — empty arrays, zero,
  negative numbers, `null`/`undefined` inputs are exactly where real bugs
  hide.

## Worked Example

See [`examples/math.js`](examples/math.js) and
[`examples/math.test.js`](examples/math.test.js). Run the tests with:

```bash
npx jest day-45/examples/math.test.js
```

## Exercises

Work in [`exercises/stringUtils.js`](exercises/stringUtils.js) (implement
the functions) and [`exercises/stringUtils.test.js`](exercises/stringUtils.test.js)
(the tests are provided — make them pass).

1. **Implement `capitalize(str)`** — uppercases the first letter, e.g.
   `'hello'` → `'Hello'`. Run the tests to check.
2. **Implement `reverse(str)`** — reverses a string.
3. **Implement `truncate(str, maxLength)`** — cuts a string to `maxLength`
   characters, appending `'...'` only if it was actually cut.
4. **Implement `isPalindrome(str)`** — case-insensitive check, ignoring
   spaces.
5. **Stretch: write one more test yourself** — add a `test()` for an edge
   case not already covered (e.g. `capitalize('')`), and make sure your
   implementation handles it.

Run `npx jest day-45/exercises/stringUtils.test.js` to check your work as
you go — a red/green loop, not a run-once-at-the-end check.

## Common Gotchas

- **`.toBe` on objects/arrays almost always fails**, even when the content
  looks identical — it's a reference check. Reach for `.toEqual` unless you
  specifically mean "the exact same object in memory."
- **Forgetting to `module.exports` the function under test** — a test file
  that `require`s something undefined will fail with a confusing "is not a
  function" error that has nothing to do with your actual logic.
- **Testing implementation details instead of behavior** — a good test
  checks *what a function returns/does* for given inputs, not *how* it does
  it internally; tests that are too tightly coupled to internals break
  every time you refactor, even when the actual behavior didn't change.

## Solutions

The tests in `exercises/stringUtils.test.js` are themselves the spec for
"done" — run them as you go. See `solutions/` for a complete reference
implementation (with the same tests passing against it) after attempting
the exercises yourself.
