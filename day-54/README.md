# Day 54: Routing in Express

**Module:** 6 — Node, Express, Full-Stack Capstone
**Environment:** Node

## Explanation

Day 53 used `app.get('/', ...)` once. Real APIs need many routes, with
dynamic segments and query strings — today covers the rest of Express's
routing.

### HTTP methods as route methods

```js
app.get('/books', handler);     // read
app.post('/books', handler);    // create
app.put('/books/:id', handler); // full update
app.delete('/books/:id', handler); // delete
```
Each matches both a **path** and an HTTP **method** — the same path can have
different handlers for different methods (full REST conventions: Day 56).

### Route parameters — `:name`

A colon-prefixed segment captures part of the URL into `req.params`:
```js
app.get('/books/:id', (req, res) => {
  res.json({ requestedId: req.params.id });
});
// GET /books/42  ->  req.params.id === '42' (always a STRING)
```
You can have multiple params: `/users/:userId/books/:bookId` gives
`req.params.userId` and `req.params.bookId`.

### Query strings — `req.query`

Everything after `?` in the URL, parsed automatically into an object:
```js
app.get('/search', (req, res) => {
  res.json({ term: req.query.q, page: req.query.page });
});
// GET /search?q=dune&page=2  ->  req.query = { q: 'dune', page: '2' }
```
Also always **strings** — same gotcha as `req.params`, convert with
`Number(...)` before doing math.

### express.Router — organizing routes into groups

For anything beyond a handful of routes, group related ones into a
**Router** and mount it under a prefix:
```js
// booksRouter.js
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => { /* GET /books */ });
router.get('/:id', (req, res) => { /* GET /books/:id */ });

module.exports = router;

// server.js
const booksRouter = require('./booksRouter');
app.use('/books', booksRouter); // everything in booksRouter is now prefixed with /books
```
This is exactly the structure Day 58's full CRUD API and the capstone
(Days 59–60) use — one router file per resource, kept out of the main
server file.

### Route matching order, again

Same rule as Day 53's 404 fallback: Express matches routes **in the order
they're registered**, first match wins. `/books/:id` would also match a
literal `/books/new` (treating `'new'` as the `:id` value) if `/books/new`
isn't registered *before* it — order specific routes before general/dynamic
ones when they could otherwise collide.

## Worked Example

See [`examples/server.js`](examples/server.js) and
[`examples/booksRouter.js`](examples/booksRouter.js). Run with:

```bash
node day-54/examples/server.js
```
then try `http://localhost:3000/books`,
`http://localhost:3000/books/2`, and
`http://localhost:3000/search?q=dune&page=2`.

## Exercises

Work in [`exercises/server.js`](exercises/server.js) and
[`exercises/usersRouter.js`](exercises/usersRouter.js).

1. **A router file** — in `usersRouter.js`, create an `express.Router()`
   with `GET /` returning a hardcoded array of user objects as JSON.
2. **A route param** — add `GET /:id` to the same router, returning
   `{ requestedId: req.params.id }`.
3. **Mount the router** — in `server.js`, `require` and `app.use('/users',
   usersRouter)` it.
4. **A query string route** — add `GET /api/greet?name=...` directly on
   `app` in `server.js`, responding with a greeting using `req.query.name`
   (default to `'stranger'` if missing).
5. **Stretch: route order collision** — add both `GET /users/me` (a fixed
   "current user" route) and confirm it works correctly *only* if
   registered before `GET /:id` in the router — try registering it after
   instead, and observe `/users/me` gets swallowed by the `:id` route
   (`id` becomes the string `'me'`).

Run it (`node day-54/exercises/server.js`) and check routes with a browser
or `curl`.

## Common Gotchas

- **`req.params`/`req.query` values are always strings** — `req.params.id`
  from `/books/2` is `'2'`, not `2`. Convert explicitly before numeric
  comparisons or math.
- **Specific routes must come before dynamic ones that could match the same
  URL shape** — `/users/me` after `/users/:id` never gets reached, since
  `:id` greedily matches `'me'` first.
- **Forgetting to `module.exports = router`** in a router file — a common
  copy-paste miss that leaves `app.use('/prefix', undefined)`, crashing the
  server at startup with a confusing error.

## Solutions

See `solutions/` after attempting the exercises yourself.
