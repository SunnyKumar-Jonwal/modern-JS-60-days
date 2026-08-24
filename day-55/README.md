# Day 55: Request/Response, Status Codes & Middleware

**Module:** 6 — Node, Express, Full-Stack Capstone
**Environment:** Node

## Explanation

### The request object, in more depth

- `req.params` — route params (Day 54)
- `req.query` — query string (Day 54)
- `req.body` — the parsed request body (needs `express.json()` middleware —
  see below) — how `POST`/`PUT` requests send data
- `req.headers` — an object of the request's HTTP headers
- `req.method` — `'GET'`, `'POST'`, etc.
- `req.path` — the URL path, without the query string

### Status codes — telling the client what happened

Every response has a numeric status code. The ranges:
- **2xx — success**: `200 OK` (default), `201 Created` (after a successful
  `POST`), `204 No Content` (success, nothing to send back — common for
  `DELETE`)
- **4xx — client error**: `400 Bad Request` (malformed input), `404 Not
  Found`, `401 Unauthorized`/`403 Forbidden` (not covered deeply here)
- **5xx — server error**: `500 Internal Server Error` (something broke on
  the server's side, not the client's fault)

```js
res.status(201).json({ id: newItem.id }); // chainable — status THEN send
res.status(404).json({ error: 'Not found' });
res.sendStatus(204); // status only, no body
```
Picking the *right* status code (Day 56 builds on this for full REST
conventions) is part of designing a usable API — a client program checks
the status to decide what happened, not just the body content.

### Middleware — functions that run between request and response

A **middleware function** runs *before* your route handler, and can
inspect/modify `req`/`res`, or stop the request early:
```js
function logger(req, res, next) {
  console.log(`${req.method} ${req.path}`);
  next(); // MUST call this to let the request continue to the next handler
}

app.use(logger); // runs for every request
```
- `next()` passes control to the next middleware/route handler in line —
  forgetting it means the request just **hangs forever** (Day 53/54's
  "route never responds" bug, but for a subtler reason).
- Middleware can be applied globally (`app.use(fn)`), to a specific path
  (`app.use('/api', fn)`), or to one route
  (`app.get('/books', authCheck, handler)` — multiple functions in a row,
  each must call `next()` to reach the next).

### Built-in middleware you'll actually use

```js
app.use(express.json());   // parses a JSON request body into req.body
app.use(express.static('public')); // serves files from a folder directly
```
`express.json()` is required for `req.body` to exist at all on `POST`/`PUT`
requests with a JSON body — a very common "why is req.body undefined"
beginner bug is simply forgetting this line.

### Error-handling middleware

A middleware function with **four** parameters (`err, req, res, next`) is
special-cased by Express as an error handler — placed *last*:
```js
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});
```

## Worked Example

See [`examples/server.js`](examples/server.js). Run with:

```bash
node day-55/examples/server.js
```
then try a `GET`, and a `POST` with a JSON body (e.g. via `curl`):
```bash
curl -X POST http://localhost:3000/echo -H "Content-Type: application/json" -d "{\"hello\":\"world\"}"
```

## Exercises

Work in [`exercises/server.js`](exercises/server.js).

1. **Logging middleware** — write and `app.use()` a middleware that logs
   `METHOD path` for every request.
2. **express.json() + req.body** — add `POST /echo` that responds with
   whatever JSON body was sent, wrapped as `{ youSent: req.body }`.
3. **Status codes** — add `POST /items` that responds `201` with the
   created item, and `GET /items/:id` that responds `404` with an error
   object if the id isn't found in a small hardcoded array.
4. **Route-specific middleware** — write a middleware `requireName` that
   checks `req.body.name` exists, calling `next()` if so, or responding
   `400` if not; apply it to `POST /items` only (not globally).
5. **Stretch: error-handling middleware** — add a route that deliberately
   `throw`s inside an otherwise-normal handler wrapped so Express catches
   it (or calls `next(error)` manually), and a final 4-argument error
   handler that responds `500` with a generic message.

## Common Gotchas

- **Forgetting `next()`** in a middleware silently hangs every request that
  passes through it — no error, no response, just an infinite wait (from
  the client's perspective, the server looks frozen for that request).
- **Forgetting `app.use(express.json())`** before routes that read
  `req.body` — `req.body` is `undefined` without it, not an empty object.
- **Middleware order matters, same as routes.** `express.json()` (and any
  auth/logging middleware) needs to run *before* the routes that depend on
  what it sets up — registering it after the routes that need it doesn't
  work.

## Solutions

See `solutions/` after attempting the exercises yourself.
