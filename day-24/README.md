# Day 24: Event Bubbling, Delegation & Propagation

**Module:** 3 — DOM & Browser
**Environment:** Browser — open the `.html` files in an actual browser.

## Explanation

### Bubbling

When an event fires on an element, it doesn't just run listeners on that
element — it then **bubbles up** through every ancestor, in order, running
their listeners for that same event type too:

```html
<div id="outer">
  <div id="inner">
    <button id="btn">Click</button>
  </div>
</div>
```
Clicking `#btn` fires `'click'` listeners on `#btn`, then `#inner`, then
`#outer`, then `document`, in that order — unless something stops it.

### Stopping propagation

`event.stopPropagation()` inside a listener prevents the event from
continuing to bubble further up.

### Event delegation

Because of bubbling, you can attach **one** listener to a common parent
instead of one listener per child — and use `event.target` to figure out
which specific child was actually interacted with:

```js
document.getElementById('list').addEventListener('click', (event) => {
  if (event.target.matches('li')) {
    console.log('clicked:', event.target.textContent);
  }
});
```
This is hugely useful for **dynamic lists** — items added *after* the page
loads are automatically covered too, since the listener lives on the parent,
not on each individual item (which wouldn't exist yet when you originally
attached listeners). This is the pattern the Day 30 To-Do App leans on.

### Capturing (the other phase, briefly)

Events actually have three phases: **capturing** (top-down, root to target),
**target** (on the element itself), then **bubbling** (bottom-up, the one
above). By default, `addEventListener` listens during the bubbling phase;
pass `{ capture: true }` as a third argument to listen during capturing
instead. You'll rarely need this — it's worth knowing it exists, not
memorizing.

## Worked Example

Open [`examples/index.html`](examples/index.html), which loads
[`examples/bubbling.js`](examples/bubbling.js) — click around the nested
boxes and the delegated list, then check the console (F12).

## Exercises

Open [`exercises/index.html`](exercises/index.html) →
[`exercises/exercises.js`](exercises/exercises.js).

1. **Observe bubbling** — attach click listeners to `#outer`, `#inner`, and
   `#btn` (each just logging its own id) and click the button; observe the
   order they fire in.
2. **Stop it** — add `event.stopPropagation()` to the `#inner` listener and
   click the button again; observe `#outer`'s listener no longer fires.
3. **Delegated list clicks** — attach ONE listener to `#itemList` that logs
   which `<li>` was clicked, using `event.target`.
4. **Dynamically added items still work** — add a new `<li>` to `#itemList`
   *after* the page loads (via a button), click it, and confirm the
   delegated listener from exercise 3 still catches it.
5. **Stretch: delegated delete buttons** — given a list where each `<li>`
   has a small "×" delete button inside it, attach ONE listener on the list
   that removes the parent `<li>` when a delete button is clicked (check
   `event.target` matches the delete button, not the `<li>` itself).

## Common Gotchas

- **Not every event bubbles.** Most do (`click`, `keydown`, `input`), but a
  few notable ones don't by default (`focus`, `blur`) — check MDN if a
  listener on a parent seems to mysteriously never fire for a specific event
  type.
- **`event.target` vs `event.currentTarget`** — `target` is where the event
  *originated* (the actual element clicked); `currentTarget` is the element
  the *listener* is attached to. In a delegated listener on a parent, these
  are usually different — `target` is what you want to inspect.
- **Delegation needs a check on `event.target`** before acting — a listener
  on `#itemList` fires for clicks anywhere inside it, including padding or
  child elements you didn't intend to match. Use `.matches(selector)` or
  check `.tagName`/`.className` to filter.

## Solutions

See `solutions/` after attempting the exercises yourself.
