# Day 1: What is JavaScript? History & How JS Engines Work

**Module:** 1 — JS Fundamentals
**Environment:** Node

## Explanation

JavaScript was created by Brendan Eich at Netscape in 1995 — famously, in about
10 days. It was originally a scripting language for making web pages interactive
(think: validating a form, popping up an alert). Despite the name, **it has
nothing to do with Java** — the name was a marketing decision at a time when Java
was popular.

To keep different browser vendors from inventing incompatible dialects, JavaScript
was standardized as **ECMAScript** (ES) by ECMA International. When you see "ES6"
or "ES2015", that's a version of this standard. Modern JS engines implement this
spec, plus browser or runtime-specific extras (like the DOM, or Node's `fs`
module).

Today JavaScript runs in two main places:
- **Browsers** — every major browser has a JS engine built in (Chrome/Edge use
  **V8**, Firefox uses **SpiderMonkey**, Safari uses **JavaScriptCore**).
- **Servers/tools** — **Node.js** takes Chrome's V8 engine and lets it run outside
  the browser, with access to the file system, network, etc. That's what you're
  using right now to run these examples with the `node` command.

### What does a JS engine actually do?

A JS engine takes your source code and executes it in roughly two phases:

1. **Parsing/compiling** — the engine reads your code, checks it for syntax
   errors, and turns it into an internal representation. Modern engines use
   **JIT (Just-In-Time) compilation**: they compile JS to machine code on the fly,
   optimizing "hot" code (code that runs often) as they go. This is why an
   engine like V8 can make JavaScript — a dynamically typed, interpreted-feeling
   language — run fast.
2. **Execution** — the engine runs the compiled code, managing memory (allocating
   space for variables/objects, and later reclaiming it via **garbage
   collection**) as it goes.

One detail that matters for everything you'll learn later: JavaScript engines run
your code on a **single main thread**. Only one piece of JS runs at a time. How
JS still handles things like network requests without freezing everything is the
**event loop** — covered properly in Module 4 (Day 36). For now, just know: JS is
single-threaded, and that's an intentional design, not a limitation you need to
work around yet.

## Worked Example

See [`examples/hello-world.js`](examples/hello-world.js) and
[`examples/console-methods.js`](examples/console-methods.js). Run them with:

```bash
node day-01/examples/hello-world.js
node day-01/examples/console-methods.js
```

`hello-world.js` shows the simplest possible JS program: one statement, one
output. `console-methods.js` shows that `console` has more than just `.log` —
`.error`, `.warn`, `.table`, and `.group` all exist to make output more useful
while you're learning and debugging.

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js). Each exercise is a
function with a `// TODO` — fill in the body, then run the file with `node` to
check your output.

1. **Greet yourself** — use `console.log` to print a greeting that includes your
   name.
2. **Log a warning** — use `console.warn` to print a message warning that "this
   feature is still in development."
3. **Table of languages** — use `console.table` to print an array of at least 3
   objects, each with a `name` and `yearsExperience` field, representing
   languages/tools you've used before (even non-JS ones).
4. **Grouped logs** — use `console.group('Why I'm learning JavaScript')`, log
   3 reasons with `console.log`, then close the group with `console.groupEnd()`.
5. **Stretch: timed block** — use `console.time('label')` and
   `console.timeEnd('label')` around any few lines of code to see how engines can
   measure their own execution time.

## Common Gotchas

- **"JavaScript" ≠ "Java."** Completely different languages, different creators,
  different everything. The shared name is a historical accident.
- **`console.log` isn't part of the JavaScript language itself.** It's provided
  by the *environment* (Node, or the browser). This is why the same JS code can
  behave slightly differently in a browser console vs. a Node terminal.
- **JS is single-threaded.** If you're coming from a language with easy
  multi-threading, don't go looking for `Thread` objects — JS handles concurrency
  differently, via the event loop (Day 36).

## Solutions

See `solutions/` after attempting the exercises yourself.
