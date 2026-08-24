# Day 25: Working with Forms

**Module:** 3 — DOM & Browser
**Environment:** Browser — open the `.html` files in an actual browser.

## Explanation

### The submit event

```js
const form = document.getElementById('myForm');
form.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the browser's default full-page reload
  console.log('form submitted');
});
```
Without `preventDefault()`, submitting a form navigates the browser (usually
to the same page, reloading it) — wiping out any JS state. In a JS-driven
form, you almost always want to intercept and handle it yourself instead.

### Reading input values

- Text inputs: `input.value` (always a string, even for `type="number"` —
  convert with `Number(input.value)` if you need it as a number)
- Checkboxes: `checkbox.checked` (boolean)
- Radio buttons: check `.checked` on each, or select the checked one with
  `document.querySelector('input[name="choice"]:checked')`
- Select dropdowns: `select.value` (the selected `<option>`'s value)
- Textareas: `textarea.value`

### FormData — reading a whole form at once

```js
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  console.log(data.get('username')); // reads by the input's `name` attribute
});
```
`FormData` reads every field by its `name` attribute, which is why forms
need `name="..."` on inputs (not just `id`) to work with it.

### Common input types worth knowing

`text`, `email`, `password`, `number`, `checkbox`, `radio`, `date`,
`textarea`, `select`. Browsers give some of these free built-in behavior
(e.g. `type="email"` gets basic format checking as part of native validation,
Day 26).

## Worked Example

Open [`examples/index.html`](examples/index.html), which loads
[`examples/forms.js`](examples/forms.js) — fill out the form and submit it,
then check the console (F12).

## Exercises

Open [`exercises/index.html`](exercises/index.html) →
[`exercises/exercises.js`](exercises/exercises.js).

1. **Prevent default and log** — attach a submit handler to the provided
   form that calls `preventDefault()` and logs `'form submitted'`.
2. **Read a text input** — inside that handler, read the `#username` field's
   value and log it.
3. **Read a checkbox and radio group** — read the `#subscribe` checkbox's
   `.checked`, and find which `input[name="plan"]` radio is checked.
4. **FormData** — rewrite the value-reading from exercises 2–3 using
   `FormData` instead, reading each field by its `name` attribute.
5. **Stretch: reset the form** — after logging the submitted data, call
   `form.reset()` to clear all the fields back to their defaults.

## Common Gotchas

- **Forgetting `event.preventDefault()`** is the single most common forms
  bug — the page reloads/navigates and your handler's work is lost before
  you even see it in the console.
- **`FormData` reads by `name`, not `id`.** A very common mistake is giving
  inputs an `id` (for `document.getElementById`/labels) but forgetting
  `name` — `FormData` silently won't include that field at all.
- **Number inputs still give you a string.** `numberInput.value` is
  `"42"`, not `42` — remember to convert (`Number(...)` or `parseFloat(...)`)
  before doing math with it.

## Solutions

See `solutions/` after attempting the exercises yourself.
