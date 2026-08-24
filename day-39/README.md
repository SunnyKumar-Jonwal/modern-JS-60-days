# Day 39: Loading States & UX in Async UIs

**Module:** 4 — Asynchronous JavaScript
**Environment:** Browser — open the `.html` files in an actual browser.

## Explanation

No new API today — this is about a UX pattern that matters every time
async code touches the DOM: **every fetch has (at least) three possible UI
states**, and a well-built UI accounts for all three:

1. **Loading** — the request is in flight. Show *something* (text, a
   spinner, a disabled button) — a UI that just looks frozen while waiting
   reads as broken, not "still working."
2. **Success** — data arrived. Render it, and make sure any loading/error
   indicator from step 1 is cleared.
3. **Error** — the request failed. Show a clear, specific message — and
   again, make sure the loading indicator is cleared.

### The pattern

```js
async function loadData() {
  setState('loading');
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    setState('success', data);
  } catch (error) {
    setState('error', error.message);
  }
}

function setState(status, payload) {
  const statusEl = document.getElementById('status');
  const contentEl = document.getElementById('content');
  if (status === 'loading') {
    statusEl.textContent = 'Loading...';
    contentEl.innerHTML = '';
  } else if (status === 'success') {
    statusEl.textContent = '';
    render(payload); // fills contentEl
  } else if (status === 'error') {
    statusEl.textContent = `Error: ${payload}`;
    contentEl.innerHTML = '';
  }
}
```
This is exactly the state → render pattern from Day 29, just with `status`
as an explicit extra piece of state alongside the data itself.

### Disabling controls during a request

A very common refinement: disable the trigger (a button, a form) while a
request is in flight, so the user can't fire a second overlapping request by
clicking again before the first one resolves:
```js
button.disabled = true;
try {
  await doSomething();
} finally {
  button.disabled = false; // re-enable whether it succeeded or failed
}
```
`finally` (Day 32/35) is exactly the right tool here — it runs regardless of
outcome, so the button never gets stuck disabled after a failure.

### Debouncing rapid triggers (worth knowing exists)

If a UI fires a request on every keystroke (a live search box), firing a
fetch per character is wasteful and can return results out of order.
**Debouncing** — waiting for a pause in input before firing — is the
standard fix. Not required for this course's projects, but a name worth
recognizing.

## Worked Example

Open [`examples/index.html`](examples/index.html), which loads
[`examples/loading-states.js`](examples/loading-states.js) — a button that
fetches with visible loading/success/error states and a disabled-while-busy
button. Needs internet access; try it and watch both the page and console
(F12).

## Exercises

Open [`exercises/index.html`](exercises/index.html) →
[`exercises/exercises.js`](exercises/exercises.js).

1. **Three states, one function** — write `loadJoke()` that fetches from
   `https://official-joke-api.appspot.com/random_joke` and shows loading,
   success (render the joke's `setup` and `punchline`), and error states in
   the provided elements.
2. **Disable while busy** — disable the provided `<button id="loadBtn">`
   while `loadJoke()` is in flight, and re-enable it afterward — success or
   failure — using `finally`.
3. **Prevent overlapping requests** — using a simple boolean flag (e.g.
   `let isLoading = false`), make a second click on the button do nothing
   while a request is already in flight.
4. **Clear stale errors on retry** — confirm that clicking the button again
   after an error clears the old error message before the new request's
   result (success or another error) appears.
5. **Stretch: minimum loading time** — some APIs respond so fast the
   loading state flashes and disappears, which can look glitchy. Use
   `Promise.all([fetchPromise, delay(400)])` (Day 33) so the loading state
   shows for at least 400ms even on a fast response.

## Common Gotchas

- **Forgetting the error path entirely** is the most common real-world
  version of this bug — a demo that only ever tests the success case looks
  fine until the network actually fails, and then the UI just hangs on
  "Loading..." forever.
- **Not resetting state at the *start* of a new request** — if a previous
  error message isn't cleared when a new request begins, users can briefly
  (or permanently, on a slow connection) see stale error text next to a
  loading indicator.
- **Not guarding against overlapping requests** can let a slow first request
  finish *after* a faster second one, overwriting fresh data with stale data
  — a classic "out of order responses" bug (the debouncing/cancellation note
  above is the deeper fix; a simple busy-flag guard is enough for this
  course).

## Solutions

See `solutions/` after attempting the exercises yourself.
