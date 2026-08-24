# Day 26: Form Validation

**Module:** 3 — DOM & Browser
**Environment:** Browser — open the `.html` files in an actual browser.

## Explanation

There are two layers of validation available, and real forms usually combine
both.

### Native HTML validation

HTML attributes give you validation for free, no JS required:
```html
<input type="email" required />
<input type="number" min="1" max="10" required />
<input type="text" minlength="3" maxlength="20" pattern="[A-Za-z]+" required />
```
The browser blocks submission and shows a built-in message if these aren't
satisfied. Useful, but the built-in messages/styling aren't customizable
enough for most real UIs — which is where JS validation comes in.

### JavaScript (custom) validation

Check values yourself in the `submit` handler, and manage your own error
messages:
```js
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.getElementById('email').value.trim();
  if (!email.includes('@')) {
    showError('email', 'Please enter a valid email.');
    return; // stop here — don't proceed with invalid data
  }
  // ... proceed with valid data
});
```

### Checking validity with the Constraint Validation API

Elements have built-in validity info you can inspect, combining both worlds:
- `input.validity.valid` — `true`/`false` based on native constraints
  (`required`, `pattern`, `min`/`max`, etc.)
- `input.checkValidity()` — runs native validation, returns `true`/`false`,
  triggers the browser's built-in error bubble if invalid
- `input.setCustomValidity('message')` — set a custom error message the
  native validation UI will show; pass `''` to clear it

### A common pattern: validate on submit, show inline errors

Rather than relying only on the browser's native error bubbles, most real
apps validate manually and render their own error text next to each field —
gives full control over styling and wording.

## Worked Example

Open [`examples/index.html`](examples/index.html), which loads
[`examples/validation.js`](examples/validation.js) — try submitting the form
empty, then with bad values, then with good values; check both the page and
the console (F12).

## Exercises

Open [`exercises/index.html`](exercises/index.html) →
[`exercises/exercises.js`](exercises/exercises.js).

1. **Required field check** — validate that `#name` isn't empty (after
   `.trim()`); show an error message in the provided `<span>` if it is.
2. **Email format check** — validate `#email` contains `@` and at least one
   `.` after it (a simple check, not a full regex); show/clear an error.
3. **Number range check** — validate `#age` is a number between 1 and 120;
   show/clear an error.
4. **Aggregate validity** — only allow the form to actually "submit"
   (log success) if *all* fields pass; otherwise prevent it and show all
   relevant errors at once.
5. **Stretch: live validation** — re-run a field's validation on its
   `'input'` event too, so the error clears as soon as the user fixes it,
   not only on submit.

## Common Gotchas

- **Native `required`/`pattern` validation won't run at all if you call
  `event.preventDefault()` unconditionally before checking `checkValidity()`**
  — decide up front whether you're relying on native validation, your own JS
  validation, or explicitly combining both with `checkValidity()`.
- **Trimming matters.** `'   '.length > 0` is `true`, but that's not a
  meaningful "non-empty" name — always `.trim()` before checking string
  length/emptiness.
- **Validating only on submit means errors linger** after the user fixes the
  field, unless you also clear/re-check on `'input'` (exercise 5) — a
  frequent real-world UX complaint ("why does it still say this is invalid,
  I fixed it").

## Solutions

See `solutions/` after attempting the exercises yourself.
