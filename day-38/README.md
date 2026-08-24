# Day 38: Fetching Real Data from APIs

**Module:** 4 — Asynchronous JavaScript
**Environment:** Browser — open the `.html` files in an actual browser.

## Explanation

Day 28 gave a first look at `fetch`. Now that you know Promises,
`async`/`await`, error handling, and JSON properly (Days 32–37), here's the
full picture, applied to real DOM rendering.

### The full fetch + render pattern

```js
async function loadUsers() {
  const status = document.getElementById('status');
  status.textContent = 'Loading...';
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const users = await response.json();
    renderUsers(users);
    status.textContent = '';
  } catch (error) {
    status.textContent = `Failed to load: ${error.message}`;
  }
}
```
This combines: `async`/`await` (Day 34), `try/catch` error handling
(Day 35), `response.ok` checking (Day 28's gotcha), JSON parsing (Day 37),
and a render function driven by fetched state (Day 29) — everything from
this module and the last, together.

### fetch options — sending data, not just requesting it

By default `fetch` sends a `GET` request. To send data (e.g. to a POST
endpoint):
```js
fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'My post', body: 'Content here' }),
})
  .then((response) => response.json())
  .then((data) => console.log('created:', data));
```
`JSONPlaceholder` (the free test API used throughout this module) fakes
these responses — nothing is actually persisted, but the request/response
shape is real.

### AbortController — cancelling a fetch (worth knowing exists)

```js
const controller = new AbortController();
fetch(url, { signal: controller.signal });
controller.abort(); // cancels the in-flight request
```
Useful for things like cancelling a stale search request when the user types
again before the previous one finished — not required for this course's
projects, but common in real apps.

## Worked Example

Open [`examples/index.html`](examples/index.html), which loads
[`examples/api-demo.js`](examples/api-demo.js) — fetches and renders a user
list with loading/error states. Needs internet access; check the page and
console (F12).

## Exercises

Open [`exercises/index.html`](exercises/index.html) →
[`exercises/exercises.js`](exercises/exercises.js).

1. **async/await fetch + render** — write `async function loadPosts()` that
   fetches `https://jsonplaceholder.typicode.com/posts?_limit=5`, and
   renders each post's `title` as an `<li>` in the provided `<ul>`.
2. **Loading state** — show `'Loading...'` in the provided `<p id="status">`
   before the fetch starts, and clear it once rendering finishes.
3. **Error state** — fetch an intentionally bad URL, catch the failure, and
   show a friendly message in `#status` instead of an unhandled error.
4. **POST a value** — send a POST request to
   `https://jsonplaceholder.typicode.com/posts` with a JSON body containing
   a `title` you choose, and log the fake-created response.
5. **Stretch: response.ok check** — fetch
   `https://jsonplaceholder.typicode.com/posts/99999` (doesn't exist — 404,
   but `fetch` won't reject on its own), check `response.ok`, and show an
   error state if it's false.

## Common Gotchas

- **Every one of Day 28's gotchas still applies** — `fetch` not rejecting on
  HTTP error codes is the big one; always check `response.ok`.
- **Forgetting `Content-Type: application/json` on a POST/PUT** — the body
  is sent as a raw string either way, but many real APIs use the header to
  decide how to parse it, and will reject the request (or silently
  mis-parse it) without it.
- **Not clearing a stale loading/error message** — if you show
  `'Loading...'` but forget to clear it on both the success *and* the error
  path, users can get stuck looking at a permanent loading spinner even
  after something (successfully or unsuccessfully) finished.

## Solutions

See `solutions/` after attempting the exercises yourself.
