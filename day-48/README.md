# Day 48: Debugging with node --inspect

**Module:** 5 — OOP, Testing, Tooling
**Environment:** Node

## Explanation

Day 47 covered browser DevTools. Node scripts have no browser window — but
they can still use the **exact same DevTools debugger UI**, connected to a
running Node process instead of a web page.

### Starting Node in inspect mode

```bash
node --inspect-brk day-48/examples/buggy.js
```
- `--inspect` starts the debugger and runs immediately.
- `--inspect-brk` starts the debugger and **pauses on the very first line**,
  giving you time to attach before any code runs — normally what you want.

Node prints something like:
```
Debugger listening on ws://127.0.0.1:9229/...
For help, see: https://nodejs.org/en/docs/inspector
```

### Attaching DevTools to it

Two common ways:
1. **Chrome/Edge**: open `chrome://inspect`, click "Open dedicated DevTools
   for Node" (or find your process under "Remote Target" and click
   "inspect").
2. **VS Code**: has built-in Node debugging — set a breakpoint by clicking
   left of a line number in the editor, then use the Run and Debug panel
   ("Run > Start Debugging" or F5) with a Node launch configuration.

Once attached, it's the **same interface** as Day 47: breakpoints, step
over/into/out, scope inspection, the console — just pointed at your Node
script's call stack instead of a webpage's.

### The debugger statement works here too

```js
function processOrder(order) {
  debugger; // pauses here too, exactly like in a browser — but ONLY if
            // Node was started with --inspect or --inspect-brk
  return order.items.reduce((sum, item) => sum + item.price, 0);
}
```
Without `--inspect`/`--inspect-brk`, a `debugger;` statement in Node does
nothing at all — code runs straight through.

### console methods still work identically

Everything from Day 1/47 (`console.table`, `console.group`,
`console.assert`, etc.) works exactly the same in Node's terminal output as
in a browser console — no separate skillset needed.

### When this beats console.log in Node specifically

- Debugging something deep in a call stack (many function calls in), where
  adding/removing `console.log` at each level is slow and messy.
- Inspecting a large object/array's *actual* live shape, rather than
  guessing what to print.
- Stepping through async code (Day 31–36) to see the *actual* order things
  run in, rather than reasoning about it from memory.

## Worked Example

See [`examples/buggy.js`](examples/buggy.js) — another deliberately buggy
script. Try:
```bash
node --inspect-brk day-48/examples/buggy.js
```
then attach via `chrome://inspect` or your editor, and step through. (If you
don't have DevTools handy, `console.log`-based verification is shown too —
see [`examples/README-bug-explained.md`](examples/README-bug-explained.md)
once you've tried.)

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js) — like Day 47,
each function has a planted bug. Run with `node --inspect-brk` and actually
attach a debugger at least once this lesson, even if you end up confirming
the bug with `console.log` too.

1. **Step through `sumEvens`** — should sum only even numbers from an
   array; it returns a wrong total for some inputs.
2. **Step through `findUserById`** — should return a user object or
   `undefined`; it throws instead, for a specific input.
3. **Inspect scope in `groupByCategory`** — should group an array of items
   by category; some items are going missing instead of accumulating in
   their group.
4. **Watch an async value with `debugger`** — an `async` function's awaited
   value isn't what's expected; use a breakpoint *after* the `await` to see
   what actually came back.
5. **Stretch: fix all four** — once found, fix the actual bugs.

## Common Gotchas

- **Forgetting `--inspect-brk` vs. `--inspect`** — plain `--inspect` starts
  running immediately, so a short script might finish before you manage to
  attach a debugger at all. Use `--inspect-brk` when you want to guarantee
  time to connect first.
- **Leaving `debugger;` statements in committed code** — same Day 47
  gotcha; harmless if nobody runs with `--inspect`, but a sign of leftover
  debugging that should be cleaned up.
- **Not realizing Node debugging uses the same DevTools UI** — people
  sometimes assume browser DevTools and Node debugging are unrelated skills
  to learn separately; it's the same interface, different target process.

## Solutions

See `solutions/` after attempting the exercises yourself.
