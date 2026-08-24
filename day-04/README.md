# Day 4: Data Types

**Module:** 1 — JS Fundamentals
**Environment:** Node

## Explanation

JavaScript is **dynamically typed**: you don't declare a variable's type — it's
determined by the value it currently holds, and can change.

There are 7 **primitive** types, plus **object**:

| Type | Example | Notes |
|---|---|---|
| `string` | `'hello'`, `"hi"`, `` `template` `` | Text |
| `number` | `42`, `3.14`, `-7` | JS has only one numeric type for regular numbers (no separate int/float) |
| `boolean` | `true`, `false` | |
| `undefined` | `let x;` | A variable that's been declared but not assigned |
| `null` | `let x = null;` | Explicit "no value," set intentionally |
| `symbol` | `Symbol('id')` | Unique identifiers (rarely needed early on) |
| `bigint` | `123n` | Integers larger than `Number` can safely represent |
| `object` | `{}`, `[]`, functions | Everything else — including arrays and functions |

Use `typeof` to check a value's type at runtime:
```js
typeof 'hi'      // 'string'
typeof 42        // 'number'
typeof true      // 'boolean'
typeof undefined // 'undefined'
typeof null      // 'object' — a famous, 25+ year old bug kept for compatibility
typeof {}        // 'object'
typeof []        // 'object' — arrays are objects; use Array.isArray() to check
typeof function(){} // 'function' — a special case for convenience
```

### undefined vs. null

- **`undefined`**: JavaScript's default — "nothing has been assigned here yet."
  You'll see it from an uninitialized variable, a missing object property, or a
  function with no `return`.
- **`null`**: a value *you* assign deliberately to mean "empty, on purpose."

### Type coercion (preview)

JavaScript will often convert types automatically in operations, e.g.
`'5' + 3` becomes `'53'` (string concatenation), while `'5' - 3` becomes `2`
(numeric subtraction, since `-` has no string meaning). This is called
**coercion** and is a common source of bugs — Day 5 (Operators) covers it in
more depth, especially `==` vs `===`.

## Worked Example

See [`examples/data-types.js`](examples/data-types.js). Run it with:

```bash
node day-04/examples/data-types.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Type roll call** — declare one variable of each primitive type
   (string, number, boolean, undefined, null, symbol, bigint) and log its
   `typeof`.
2. **The null bug** — log `typeof null` and write a comment explaining why the
   result is misleading.
3. **Array vs. object check** — given a variable holding an array and one
   holding a plain object, show that `typeof` can't tell them apart, but
   `Array.isArray()` can.
4. **undefined vs. null** — write a function that returns `undefined` (no
   `return` statement) and one that explicitly `return`s `null`; log both and
   explain the difference in a comment.
5. **Stretch: coercion preview** — log the result of `'5' + 3` and `'5' - 3`
   and explain in a comment why they differ.

## Common Gotchas

- **`typeof null === 'object'`.** This is a decades-old bug in the language that
  can never be fixed without breaking the web. If you need to check for `null`
  specifically, compare directly: `value === null`.
- **`typeof array === 'object'`.** Arrays aren't a separate `typeof` category.
  Use `Array.isArray(value)` to distinguish an array from a plain object.
- **Confusing `undefined` and `null`** — a function that "returns nothing"
  returns `undefined`, not `null`. Reserve `null` for values *you* set on
  purpose.

## Solutions

See `solutions/` after attempting the exercises yourself.
