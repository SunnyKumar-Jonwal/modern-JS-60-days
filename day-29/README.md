# Day 29: Building a Dynamic UI

**Module:** 3 — DOM & Browser
**Environment:** Browser — open the `.html` files in an actual browser.

## Explanation

No new APIs today — this is where Days 21–28 combine into one coherent
pattern, the same shape you'll use for the Day 30 To-Do App and beyond:

**State → Render → Events → Update state → Re-render.**

1. **State** — a plain JS variable (usually an array of objects) is the
   single source of truth for what should be on screen.
2. **Render** — one function reads the state and rebuilds the relevant part
   of the DOM to match it. Never hand-edit the DOM in scattered places for
   the same data — always go through state, then re-render.
3. **Events** — user interactions (Day 23/24) call functions that change the
   state.
4. **Update + re-render** — after state changes, call render again.

```js
let items = ['Buy milk', 'Walk the dog'];

function render() {
  const list = document.getElementById('list');
  list.innerHTML = ''; // clear and rebuild — simple, fine at this scale
  items.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });
}

function addItem(text) {
  items.push(text);
  render(); // state changed — re-render to reflect it
}

render(); // initial render on page load
```

This "clear and rebuild" render strategy is simple and good enough for
small-to-medium lists (and for this course). Frameworks like React exist
largely to make this pattern efficient at a much larger scale — but the
mental model (state drives render) carries over directly.

### Combining with persistence (Day 27) and delegation (Day 24)

Real small apps combine everything so far: load state from `localStorage` on
start, render it, use event delegation for per-item actions (since items are
created dynamically), and save to `localStorage` after every state change.
That combination is exactly the Day 30 mini-project.

## Worked Example

Open [`examples/index.html`](examples/index.html), which loads
[`examples/dynamic-ui.js`](examples/dynamic-ui.js) — a small dynamic list
with add/remove, backed by state and a render function. Try it, check the
console (F12).

## Exercises

Open [`exercises/index.html`](exercises/index.html) →
[`exercises/exercises.js`](exercises/exercises.js).

1. **State + render** — given a `books` array of strings, write `render()`
   that clears and rebuilds a `<ul>` from it; call it once on load.
2. **Add via state** — wire up a text input + button so submitting adds to
   `books` and calls `render()` — never touch the DOM list directly outside
   `render()`.
3. **Remove via delegation** — give each rendered `<li>` a small delete
   button; use one delegated listener on the list to remove the right item
   from `books` (by index) and re-render.
4. **Persist it** — save `books` to `localStorage` after every change, and
   load it back on page start (Day 27 pattern).
5. **Stretch: item count** — keep a `<p id="count">` in sync with
   `books.length` every time `render()` runs.

## Common Gotchas

- **Mutating the DOM directly *and* keeping separate state gets out of
  sync fast.** Once you have a `render()` function, every change should go
  through state, then call `render()` — resist the urge to also
  `appendChild` an item "just this once" outside that flow.
- **`innerHTML = ''` to clear a list also destroys any listeners attached
  directly to the old items** — another reason event delegation on the
  parent (Day 24) is the right tool here, since the parent itself never gets
  cleared.
- **Forgetting to re-render after a state change** is the most common bug in
  this pattern — the data is correct, the screen just doesn't reflect it yet.

## Solutions

See `solutions/` after attempting the exercises yourself.
