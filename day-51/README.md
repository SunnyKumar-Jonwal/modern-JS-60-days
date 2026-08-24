# Day 51: The Node.js Runtime & Module System

**Module:** 6 — Node, Express, Full-Stack Capstone
**Environment:** Node

## Explanation

You've been running `node file.js` since Day 1 — today covers what Node
actually *is*, and formalizes the module system you've been using
implicitly (`require`/`module.exports`) since Day 45's test files.

### What Node actually is

Recall Day 1: browsers embed a JS engine (V8 for Chrome/Edge) plus
browser-specific APIs (`document`, `fetch`, `localStorage`). **Node.js**
takes the same V8 engine and pairs it with a *different* set of APIs suited
to running outside a browser: `fs` (filesystem), `http` (networking),
`process`, `path`, and more — no `document`, no `window`, no DOM at all.

### CommonJS — Node's original module system

Every `.js` file in this course (outside `day-19`'s `.mjs` files) is a
**CommonJS module**. Node wraps each file in a function that provides a few
things automatically, without you ever writing `import`:

```js
// math.js
function add(a, b) {
  return a + b;
}
module.exports = { add }; // what this file exposes to others

// app.js
const { add } = require('./math'); // pull it in — same folder, relative path
console.log(add(2, 3));
```
- **`module.exports`** — the object (or function, or value) this file makes
  available to whoever `require`s it. Defaults to `{}` if never set.
- **`require(path)`** — loads another module and returns its
  `module.exports`. A relative path (`'./math'`) looks in the same project;
  a bare name (`'express'`, Day 53) looks in `node_modules/`.
- Node **caches** modules — `require`-ing the same file twice returns the
  *same* object both times, it doesn't re-run the file.

### Built-in globals every Node file gets

- **`__dirname`** — absolute path to the current file's folder (used back
  in Day 49 to locate `package.json` reliably, regardless of where the
  script was run *from*).
- **`__filename`** — absolute path to the current file itself.
- **`process`** — info and control over the running Node process:
  `process.argv` (command-line arguments), `process.env` (environment
  variables), `process.exit(code)`.

### CommonJS vs. ES modules — the real difference here

Day 19 introduced `import`/`export` (ES modules, `.mjs`). The syntax looks
similar to CommonJS but they're genuinely different systems under the hood
— `require` is synchronous and can be called conditionally/anywhere in a
file; `import` is resolved statically before any code runs. Node supports
both; this course defaults to CommonJS for plain scripts (matching most
existing Node tutorials/tooling you'll encounter) and uses `.mjs` only when
demonstrating ES modules specifically.

## Worked Example

See [`examples/`](examples/) — a small multi-file CommonJS project. Run it
with:

```bash
node day-51/examples/app.js
```

## Exercises

Work in [`exercises/`](exercises/) — implement
[`exercises/stringHelpers.js`](exercises/stringHelpers.js) and wire it up in
[`exercises/app.js`](exercises/app.js).

1. **Export and require** — implement `shout(str)` in `stringHelpers.js`
   (uppercases and adds `'!'`), `module.exports` it, `require` it in
   `app.js`, and call it.
2. **`__dirname`/`__filename`** — in `app.js`, log both, and log the result
   of `path.join(__dirname, 'data.txt')` (a path that doesn't have to
   actually exist for this exercise).
3. **process.argv** — log `process.argv`, then log just the "extra"
   arguments a user might pass (everything from index 2 onward). Try
   running with `node day-51/exercises/app.js hello world` to see them.
4. **Module caching** — `require` the same local module twice into two
   different variables, mutate a property on the object via the first
   variable, and confirm the second variable sees the change too (proving
   it's the same cached object).
5. **Stretch: process.env** — log `process.env.NODE_ENV` (likely
   `undefined` normally), then try running with
   `NODE_ENV=production node day-51/exercises/app.js` (macOS/Linux) or
   `set NODE_ENV=production && node day-51/exercises/app.js` (Windows) to
   see it change.

## Common Gotchas

- **Relative `require` paths are relative to the *file*, not the directory
  you ran `node` from.** `require('./math')` inside `day-51/examples/app.js`
  always looks in `day-51/examples/`, no matter what folder your terminal
  is currently in when you run the command.
- **Forgetting to `module.exports` anything** — a file that never sets
  `module.exports` gives `require`rs an empty object `{}` by default;
  destructuring a function off of it then gives `undefined`, not an error
  at the `require` line, but a confusing "is not a function" later.
- **Module caching means top-level code in a required file only runs
  once** — if a module has side-effecting code (like a `console.log`) at
  the top level, it only fires the *first* time it's required anywhere in
  the whole program, not once per `require` call.

## Solutions

See `solutions/` after attempting the exercises yourself.
