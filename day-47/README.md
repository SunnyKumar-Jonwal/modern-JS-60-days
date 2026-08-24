# Day 47: Debugging with Browser DevTools

**Module:** 5 — OOP, Testing, Tooling
**Environment:** Browser — open the `.html` file and its DevTools (F12).

## Explanation

You've been using `console.log` since Day 1 — effective, but not the whole
toolkit. Every browser ships a full debugger built in.

### The Console panel — beyond console.log

- `console.table(arrayOfObjects)` — readable tabular view (Day 1)
- `console.group()`/`console.groupEnd()` — nest related logs (Day 1)
- `console.error()`/`console.warn()` — visually distinct, and error/warning
  entries automatically capture a stack trace
- `console.assert(condition, message)` — logs `message` only if `condition`
  is falsy — a quick inline sanity check
- Right-click a logged object → "Store as global variable" — lets you poke
  at it directly in the console afterward

### Breakpoints — pausing execution

In the **Sources** panel, click a line number to set a breakpoint — when
execution reaches that line, it **pauses**, and you can:
- Inspect every variable currently in scope, right there in the panel
- **Step over** (run the current line, don't enter function calls)
- **Step into** (enter the next function call to trace through it)
- **Step out** (finish the current function, pause after it returns)
- **Resume** (continue running until the next breakpoint or the end)

This is dramatically more powerful than sprinkling `console.log` everywhere
and re-running — you can explore the *actual* live state at that exact
moment, including things you didn't think to log in advance.

### The debugger statement

Same effect as a manual breakpoint, but written directly in your code —
useful when you want a breakpoint to travel with the source:
```js
function calculateTotal(items) {
  debugger; // execution pauses here automatically, IF DevTools is open
  return items.reduce((sum, item) => sum + item.price, 0);
}
```
Has no effect at all if DevTools isn't open — safe to commit occasionally
during active debugging, but strip it out before finishing (it's a debugging
aid, not something that belongs in shipped code).

### The Elements panel + $0

Inspecting an element (right-click → Inspect) selects it in the Elements
panel — and in the Console, `$0` refers to whatever's currently selected
there, letting you run things like `$0.textContent` or `$0.classList` live.

### The Network panel

Shows every request the page makes (relevant since Day 28/38's `fetch`
calls) — status codes, response bodies, timing. The first place to look when
"the data isn't showing up" turns out to be a failed or wrong network
request rather than a JS bug.

## Worked Example

Open [`examples/index.html`](examples/index.html), which loads
[`examples/buggy.js`](examples/buggy.js) — it has a **deliberate bug**.
Open DevTools (F12), set a breakpoint (or use the included `debugger;`
statement), step through, and find it before checking
[`examples/README-bug-explained.md`](examples/README-bug-explained.md).

## Exercises

Open [`exercises/index.html`](exercises/index.html) →
[`exercises/exercises.js`](exercises/exercises.js) — each function has a
**planted bug** for you to find using DevTools, not by reading harder.

1. **Find it with console.table** — `getTopScores()` returns the wrong
   order; use `console.table` on the intermediate array to spot why.
2. **Find it with a breakpoint** — `calculateDiscount()` gives a wrong
   number for some inputs; set a breakpoint and step through with a failing
   input.
3. **Find it with the debugger statement** — `formatName()` crashes on
   certain input; a `debugger;` statement is already placed — use it to
   inspect the value right before the crash.
4. **Find it with console.assert** — add a `console.assert` inside
   `validateAge()` to catch when it returns a nonsensical result during
   normal use.
5. **Stretch: fix all four** — once you've found each bug using DevTools,
   fix the actual code so `exercises.js` produces correct output.

## Common Gotchas

- **Console statements left in shipped code** are a common code-review
  complaint — `debugger;` especially, since it visibly pauses execution for
  anyone with DevTools open. Remove debugging aids before committing.
- **Relying only on `console.log` for complex bugs** wastes time —
  reproducing, adding a log, re-running, repeat. A breakpoint lets you
  inspect *everything* in scope at that moment, once, without guessing what
  to log in advance.
- **Not checking the Network panel first** for "my fetched data is wrong"
  bugs — it's common to debug JS logic for a while before realizing the
  actual request/response was the problem all along.

## Solutions

This day is about the *process* of finding bugs with tools, not a
code-writing exercise — see `examples/README-bug-explained.md` for the
worked example's bug, and `solutions/exercises.js` for the four fixed
functions from the exercises, once you've tried finding them yourself.
