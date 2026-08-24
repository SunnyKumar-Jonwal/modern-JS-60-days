# Day 5: Operators

**Module:** 1 — JS Fundamentals
**Environment:** Node

## Explanation

### Arithmetic

`+ - * / % **` (`%` is remainder, `**` is exponent). `+` also concatenates
strings, which is the source of most coercion confusion (Day 4 preview).

### Assignment

`=` assigns. Compound forms update in place: `+=`, `-=`, `*=`, `/=`, `%=`,
`**=` (e.g. `x += 1` is short for `x = x + 1`).

### Comparison — `==` vs `===`

- **`===`** ("strict equality") compares value *and* type — no coercion.
- **`==`** ("loose equality") coerces types before comparing, leading to
  surprises like `'5' == 5` being `true` and `null == undefined` being `true`.

**Use `===` (and `!==`) by default.** Only reach for `==` when you specifically
want the coercion behavior (rare, and usually better written explicitly anyway).

Other comparisons: `< > <= >=` work as expected for numbers, and compare
strings lexicographically.

### Logical operators

- `&&` (AND), `||` (OR), `!` (NOT) — work with booleans, but also with any
  value via **truthy/falsy** rules (see Gotchas).
- `??` ("nullish coalescing") — returns the right side only if the left side is
  `null` or `undefined` (unlike `||`, which also falls through on `0`, `''`,
  `false`): `const port = userPort ?? 3000;`

### Ternary operator

A compact `if/else` that produces a value:
```js
const label = age >= 18 ? 'adult' : 'minor';
```

## Worked Example

See [`examples/operators.js`](examples/operators.js). Run it with:

```bash
node day-05/examples/operators.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Arithmetic basics** — compute and log the sum, difference, product,
   quotient, remainder, and 3rd power of two numbers of your choice.
2. **`==` vs `===`** — log the result of `'5' == 5` and `'5' === 5`, and
   explain the difference in a comment.
3. **Truthy/falsy check** — given an array containing `0, '', null, undefined,
   NaN, 'hello', 1`, log which values are truthy vs falsy using `!!value`.
4. **Nullish coalescing vs. OR** — given `const votes = 0;`, show that
   `votes || 10` and `votes ?? 10` give *different* results, and explain why.
5. **Stretch: ternary** — write a one-line ternary that labels a number as
   `'even'` or `'odd'` using `%`.

## Common Gotchas

- **`==` coercion surprises:** `'' == false` → `true`, `'0' == false` → `true`,
  `null == undefined` → `true`, but `null == 0` → `false`. The rules are
  inconsistent enough that memorizing them isn't worth it — just use `===`.
- **Falsy values** are exactly these eight: `false, 0, -0, 0n, '', null,
  undefined, NaN`. **Everything else is truthy** — including `'0'` (non-empty
  string!), `[]`, and `{}` (empty array/object are truthy, which surprises a
  lot of people).
- **`||` vs `??`:** `0 || 'default'` gives `'default'` (0 is falsy), but
  `0 ?? 'default'` gives `0` (0 is neither null nor undefined). Use `??` when
  `0` or `''` should count as a valid, intentional value.

## Solutions

See `solutions/` after attempting the exercises yourself.
