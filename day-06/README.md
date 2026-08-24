# Day 6: Control Flow (if/else, switch)

**Module:** 1 — JS Fundamentals
**Environment:** Node

## Explanation

Control flow lets your program make decisions.

### if / else if / else

```js
if (temperature > 30) {
  console.log('hot');
} else if (temperature > 15) {
  console.log('mild');
} else {
  console.log('cold');
}
```

The condition is evaluated for truthiness (Day 5) — it doesn't have to be a
literal `true`/`false`.

### switch

Useful when you're comparing one value against many possible exact matches:

```js
switch (day) {
  case 'Mon':
  case 'Tue':
  case 'Wed':
  case 'Thu':
  case 'Fri':
    console.log('weekday');
    break;
  case 'Sat':
  case 'Sun':
    console.log('weekend');
    break;
  default:
    console.log('not a valid day');
}
```

`switch` uses `===` comparison internally (no coercion). Each `case` needs a
`break` (or `return`) or execution **falls through** into the next case — that's
sometimes intentional (like the weekday grouping above) but is a common bug
source when it's not.

### When to use which

- A handful of true/false conditions → `if/else`.
- One value checked against many specific options → `switch`, or (once you know
  them) an object lookup.

## Worked Example

See [`examples/control-flow.js`](examples/control-flow.js). Run it with:

```bash
node day-06/examples/control-flow.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Grade classifier** — write `if/else if/else` that takes a numeric score
   and logs `'A'`, `'B'`, `'C'`, or `'F'` using reasonable cutoffs.
2. **Switch on season** — given a month name, use `switch` (grouping fallthrough
   cases) to log which season it's in.
3. **Truthy condition** — write an `if` whose condition is a non-boolean value
   (e.g. a string or a number) and explain in a comment why the branch runs
   or doesn't.
4. **Fallthrough bug** — given a `switch` that's missing a `break`, find and
   fix the bug so it no longer falls through unintentionally.
5. **Stretch: nested conditions** — write a function that classifies a
   triangle as `'equilateral'`, `'isosceles'`, or `'scalene'` given three side
   lengths, using nested/combined `if` conditions.

## Common Gotchas

- **Missing `break` in `switch`** silently falls through to the next case —
  this is the single most common `switch` bug. Intentional fallthrough (like
  grouping multiple cases) should be commented so it's clearly on purpose.
- **`switch` uses strict comparison.** `case '5':` will not match a value of
  `5` (number) — same trap as `===` vs `==`.
- **Truthy conditions can hide bugs.** `if (userInput)` treats `''`, `0`, and
  `'0'` differently — make conditions explicit (`if (userInput !== '')`) when
  the distinction matters.

## Solutions

See `solutions/` after attempting the exercises yourself.
