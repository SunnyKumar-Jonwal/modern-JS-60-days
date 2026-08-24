# Day 2: Syntax, Statements & Comments

**Module:** 1 — JS Fundamentals
**Environment:** Node

## Explanation

A JavaScript program is a sequence of **statements** — instructions the engine
executes one after another. `console.log('hi');` is a statement. So is
`let x = 5;`. Most statements end in a semicolon.

### Semicolons and ASI

JavaScript has **Automatic Semicolon Insertion (ASI)**: if you forget a
semicolon, the engine often inserts one for you at a line break. This is why you
can write code without semicolons and it usually still works. "Usually" is doing
a lot of work in that sentence — ASI has edge cases that bite people (see
Gotchas). This course writes semicolons explicitly, which is the safer habit.

### Statements vs. expressions

An **expression** produces a value: `2 + 2`, `'a' + 'b'`, `isReady`. A
**statement** is a complete instruction, which may contain expressions:
`let sum = 2 + 2;` is a statement containing the expression `2 + 2`.

### Whitespace and case sensitivity

JavaScript mostly ignores extra whitespace (spaces, tabs, blank lines) — it's
there for humans to read, not for the engine. JavaScript **is** case-sensitive:
`myVariable` and `myvariable` are two different names.

### Comments

Two forms:
```js
// a single-line comment — everything after // on this line is ignored

/* a multi-line comment
   can span several lines */
```

### Blocks

Curly braces `{ }` group multiple statements into a **block** — used by
functions, `if`, loops, and more, starting later this module.

## Worked Example

See [`examples/statements-and-comments.js`](examples/statements-and-comments.js).
Run it with:

```bash
node day-02/examples/statements-and-comments.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Fix the syntax** — a snippet has a missing semicolon and a stray brace;
   correct it so it runs.
2. **Expression vs. statement** — write one line that is just an expression
   (its value is discarded) and one line that is a statement using that same
   expression's value.
3. **Comment practice** — add a single-line comment explaining what the next
   line of provided code does, and wrap two lines in a multi-line comment to
   temporarily "turn them off."
4. **Case sensitivity bug hunt** — a snippet fails because of a casing mismatch
   between where a variable is declared and where it's used; find and fix it.
5. **Stretch: ASI trap** — given a `return` statement broken across two lines
   in a way that breaks it, rewrite it correctly on one line and explain why in
   a comment.

## Common Gotchas

- **The ASI trap with `return`:**
  ```js
  function getValue() {
    return
    { value: 42 };
  }
  ```
  ASI inserts a semicolon right after `return`, so this function returns
  `undefined` — the object literal is unreachable, dead code. Always put the
  value on the same line as `return`.
- **Relying on ASI everywhere** can cause confusing bugs when a line starts with
  `(`, `[`, backtick, `+`, or `-` — ASI won't always insert a semicolon where you
  expect. Explicit semicolons avoid this entirely.
- **Case sensitivity** trips up people coming from case-insensitive contexts
  (like some SQL dialects, or file systems on Windows/macOS by default).

## Solutions

See `solutions/` after attempting the exercises yourself.
