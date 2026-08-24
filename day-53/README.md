# Day 53: Building Your First Express Server

**Module:** 6 — Node, Express, Full-Stack Capstone
**Environment:** Node

## Explanation

**Express** is the most widely used web framework for Node — it sits on top
of Node's built-in `http` module and makes handling requests/responses far
less tedious to write by hand.

### The smallest possible server

```js
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
```
- `express()` creates an **app** — the central object you configure routes
  and behavior on.
- `app.get(path, handler)` registers a **route**: when an HTTP `GET`
  request comes in for `path`, run `handler(req, res)`. Full routing depth
  is Day 54 — this is just enough to get one running.
- `req` (request) and `res` (response) are provided to every handler —
  `req` describes what the client sent, `res` is how you send something
  back.
- `res.send(...)` sends a response body and ends the request — Express
  picks a reasonable `Content-Type` automatically based on what you pass
  (a string → `text/html`; an object → JSON).
- `app.listen(port, callback)` starts the server, actually listening for
  incoming connections on that port. The callback runs once it's ready.

### Running and testing it

```bash
node day-53/examples/server.js
```
Then, in a browser (or another terminal with `curl`), visit
`http://localhost:3000` — the server keeps running until you stop it
(Ctrl+C in the terminal) — unlike every other script in this course so far,
**it doesn't exit on its own**, because it's actively listening for
connections.

### res.json — sending structured data

```js
app.get('/api/status', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});
```
`res.json(obj)` stringifies `obj` (Day 37) and sets the right
`Content-Type: application/json` header automatically — the standard way an
API responds with data (full REST API depth is Day 56).

### Picking a port

Ports below 1024 need admin/root privileges on most systems; `3000`,
`5000`, and `8080` are common conventional choices for local development.
Two servers can't listen on the *same* port at the same time — if you see
an `EADDRINUSE` error, something (maybe a server you forgot was still
running) already has that port.

## Worked Example

See [`examples/server.js`](examples/server.js). Run it with:

```bash
node day-53/examples/server.js
```
then visit `http://localhost:3000` and `http://localhost:3000/api/status`
in a browser. Stop it with Ctrl+C when done.

## Exercises

Work in [`exercises/server.js`](exercises/server.js).

1. **A minimal server** — create an Express app listening on port `3001`
   with one `GET /` route that sends the text `'Exercise server running'`.
2. **A JSON route** — add `GET /api/hello` that responds with
   `res.json({ message: 'Hello, API!' })`.
3. **A route with a fixed value** — add `GET /api/random` that responds
   with `res.json({ value: 42 })` (a placeholder — real dynamic values come
   with routing/params, Day 54).
4. **Startup log** — make the `app.listen` callback log a clear message
   including the port number.
5. **Stretch: a 404 fallback** — add `app.use((req, res) => { ... })` as
   the *last* thing registered, responding with a `404` status (via
   `res.status(404)`) and a JSON error message, for any route not matched
   above.

Run it (`node day-53/exercises/server.js`) and check each route in a
browser or with `curl http://localhost:3001/api/hello`.

## Common Gotchas

- **The server process never exits on its own** — that's correct behavior,
  not a bug (Day 55/56 build on long-running servers throughout). Ctrl+C in
  the terminal stops it. Forgetting this and waiting for a script to
  "finish" is a common early confusion.
- **`EADDRINUSE: address already in use`** means something is already
  listening on that port — often a previous run of the same server you
  forgot to stop. Stop the old process, or use a different port.
- **Route order matters.** Express checks routes top-to-bottom and uses the
  *first* match — a catch-all/404 handler (exercise 5) has to be registered
  **last**, or it would intercept every request before more specific routes
  ever get a chance.

## Solutions

See `solutions/` after attempting the exercises yourself.
