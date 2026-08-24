# Day 23: Event Handling Basics

**Module:** 3 — DOM & Browser
**Environment:** Browser — open the `.html` files in an actual browser.

## Explanation

Events are how a page reacts to things happening — a click, a key press, the
page finishing loading. JavaScript lets you **listen** for these and run code
in response.

### addEventListener

The standard way to handle events:
```js
const button = document.querySelector('#save');
button.addEventListener('click', function (event) {
  console.log('clicked!', event);
});
```
You can attach multiple listeners for the same event to the same element —
they all run. This is why `addEventListener` is preferred over the older
`element.onclick = ...` style, which only allows one handler at a time
(assigning a second overwrites the first).

### The event object

The callback receives an **event object** with useful info:
- `event.type` — `'click'`, `'keydown'`, etc.
- `event.target` — the exact element the event happened on
- `event.preventDefault()` — stops the browser's default behavior (e.g. a
  form actually submitting — relevant Day 25/26)

### Common events

- `'click'` — mouse click (or tap)
- `'input'` — fires on every keystroke/change in a text field, live
- `'change'` — fires when a field loses focus after its value changed
  (checkboxes/selects fire this on click instead)
- `'keydown'` / `'keyup'` — individual key presses (`event.key` tells you which)
- `'submit'` — a form is submitted (Day 25)
- `'DOMContentLoaded'` (on `document`) — the HTML is fully parsed; the safe
  point to start running DOM code if your `<script>` is in `<head>`

### Removing a listener

```js
function handleClick() { /* ... */ }
button.addEventListener('click', handleClick);
button.removeEventListener('click', handleClick); // must be the SAME function reference
```

## Worked Example

Open [`examples/index.html`](examples/index.html), which loads
[`examples/events.js`](examples/events.js) — click the buttons and type in
the input, then check the console (F12).

## Exercises

Open [`exercises/index.html`](exercises/index.html) →
[`exercises/exercises.js`](exercises/exercises.js).

1. **Click counter** — attach a click listener to the provided button that
   increments and displays a count each time it's clicked.
2. **Live input echo** — attach an `'input'` listener to the provided text
   field that shows what's typed in a `<p id="output">` in real time.
3. **event.target** — attach one click listener to a `<div>` containing three
   `<button>`s, and use `event.target.textContent` inside the handler to log
   which specific button was clicked (a preview of delegation, Day 24).
4. **Remove a listener** — attach a listener, trigger it once via a button
   click, then remove it and show a second click no longer does anything.
5. **Stretch: keydown** — listen for `'keydown'` on the document and log
   `event.key` every time a key is pressed.

## Common Gotchas

- **`removeEventListener` needs the exact same function reference** used in
  `addEventListener`. `addEventListener('click', () => {...})` with an
  inline arrow function can *never* be removed — there's no reference to it
  anywhere else. Store the function in a variable if you'll need to remove it
  later.
- **`'input'` vs `'change'` on text fields** — `'input'` fires on every
  keystroke (live), `'change'` only fires once the field loses focus. Picking
  the wrong one is a common source of "why isn't this updating as I type"
  bugs.
- **Forgetting `event.preventDefault()`** on a form submit handler (Day 25)
  lets the browser do its default full-page reload/navigation, wiping out
  whatever your JS was about to do.

## Solutions

See `solutions/` after attempting the exercises yourself.
