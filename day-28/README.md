# Day 28: Intro to fetch() & Browser APIs

**Module:** 3 — DOM & Browser
**Environment:** Browser — open the `.html` files in an actual browser.

## Explanation

This is a **first look** — a full treatment of `fetch`, promises, and
async/await is Module 4 (Days 32–38). For now, just enough to make a real
network request and use the result.

### fetch basics

`fetch(url)` requests a resource and returns a **Promise** (Day 32 covers
what that means in depth — for now, think of it as "a value that will be
ready later," and `.then()` as "run this once it's ready":

```js
fetch('https://api.example.com/data')
  .then((response) => response.json()) // parse the response body as JSON
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error('Request failed:', error);
  });
```

Two steps are needed because the response headers arrive before the body is
fully downloaded — `response.json()` itself also returns a Promise, for the
fully-parsed body.

### Other browser APIs worth knowing exist

- **`window`** — the global browser object; `window.innerWidth`,
  `window.location`, `window.alert()` and friends all live here (and often
  work without the `window.` prefix, since it's the implicit global scope in
  a browser).
- **`navigator`** — info about the browser/device: `navigator.userAgent`,
  `navigator.onLine`.
- **`setTimeout`/`setInterval`** — you've already used `setTimeout` (Day 15,
  16) to schedule code to run later/repeatedly.
- **`console`** — you've used this since Day 1; also a browser API, not part
  of the JS language itself.

## Worked Example

Open [`examples/index.html`](examples/index.html), which loads
[`examples/fetch-demo.js`](examples/fetch-demo.js) — it fetches from a free
public test API ([JSONPlaceholder](https://jsonplaceholder.typicode.com/))
and renders the result. Requires an internet connection; check the console
(F12) and the page.

## Exercises

Open [`exercises/index.html`](exercises/index.html) →
[`exercises/exercises.js`](exercises/exercises.js).

1. **Basic fetch** — fetch `https://jsonplaceholder.typicode.com/todos/1`,
   parse it as JSON, and log the result.
2. **Render to the page** — take the fetched todo's `title` and put it into
   the provided `<p id="output">` element.
3. **Handle an error** — fetch an intentionally bad URL and use `.catch()` to
   log a friendly error message instead of letting it crash silently.
4. **window/navigator basics** — log `window.innerWidth` and
   `navigator.onLine`.
5. **Stretch: fetch a list** — fetch
   `https://jsonplaceholder.typicode.com/users` (an array), and render just
   the first 3 users' `name` fields as a list on the page.

## Common Gotchas

- **`fetch` doesn't reject on HTTP error status codes** (like 404 or 500) —
  only on true network failures (offline, DNS failure, etc.). Check
  `response.ok` (or `response.status`) yourself if you need to treat a 404 as
  an error:
  ```js
  fetch(url).then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  });
  ```
- **Forgetting `.catch()`** means a failed request fails silently (or, in
  stricter contexts, produces an "unhandled promise rejection" warning) —
  always handle the failure path, not just the success path.
- **This is a preview, not the full picture.** Module 4 covers `async/await`
  (a cleaner syntax for the same thing), proper error handling patterns, and
  the event loop mechanics behind all of this.

## Solutions

See `solutions/` after attempting the exercises yourself.
