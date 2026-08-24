# Day 27: localStorage & sessionStorage

**Module:** 3 — DOM & Browser
**Environment:** Browser — open the `.html` files in an actual browser.

## Explanation

Both are simple **key-value stores** built into the browser, letting a page
persist small amounts of data without a server. Same API, different lifetime:

- **`localStorage`** — persists until explicitly cleared (by code or the
  user), even after closing the browser. Shared across all tabs of the same
  origin.
- **`sessionStorage`** — cleared when the tab/window closes. Not shared
  between tabs, even of the same origin.

### The API (identical for both)

```js
localStorage.setItem('username', 'Ada');
localStorage.getItem('username');     // 'Ada'
localStorage.removeItem('username');
localStorage.clear();                 // wipes everything for this origin
localStorage.length;                  // number of stored keys
```

### Only strings — JSON for everything else

Both storages only store **strings**. Storing anything else silently calls
`.toString()` on it first, which is almost never what you want for objects
(`'[object Object]'`). Use `JSON.stringify`/`JSON.parse` (full topic Day 37)
to round-trip real data structures:
```js
const user = { name: 'Ada', age: 30 };
localStorage.setItem('user', JSON.stringify(user));

const stored = JSON.parse(localStorage.getItem('user'));
console.log(stored.name); // 'Ada' — a real object again, not a string
```

### A common pattern: load on start, save on change

```js
let todos = JSON.parse(localStorage.getItem('todos')) || [];

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}
```
This exact pattern is what makes the Day 30 To-Do App remember its list
across page reloads.

## Worked Example

Open [`examples/index.html`](examples/index.html), which loads
[`examples/storage.js`](examples/storage.js) — try it, then **reload the
page** and watch what persists vs. resets; check the console (F12).

## Exercises

Open [`exercises/index.html`](exercises/index.html) →
[`exercises/exercises.js`](exercises/exercises.js).

1. **Save and load a string** — save a username to `localStorage`, then read
   it back and log it.
2. **Save and load an object** — save a small settings object using
   `JSON.stringify`, read it back with `JSON.parse`, log a field from it.
3. **Remove and check** — remove a key, then confirm `getItem` returns `null`
   for it afterward.
4. **sessionStorage vs. localStorage** — save the same value to both; explain
   in a comment what the practical difference will be next time the tab is
   closed and reopened vs. just reloaded.
5. **Stretch: a persisted counter** — build a click counter (like Day 23)
   that saves its count to `localStorage` on every click and loads the saved
   count when the page starts, so it survives a reload.

## Common Gotchas

- **Everything is a string.** Forgetting `JSON.stringify`/`JSON.parse` around
  objects/arrays is the single most common storage bug — you'll get
  `'[object Object]'` back instead of your data.
- **`getItem` on a missing key returns `null`, not `undefined` or an
  error.** `JSON.parse(null)` actually returns `null` too (doesn't throw), so
  `JSON.parse(localStorage.getItem('missing')) || []` is a safe, common
  pattern for "load this, or default to an empty array."
- **Storage is per-origin**, and there's a size limit (typically ~5–10MB per
  origin, browser-dependent) — fine for app state and preferences, not for
  large datasets or files.

## Solutions

See `solutions/` after attempting the exercises yourself.
