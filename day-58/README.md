# Day 58: Wiring Up a Full CRUD API

**Module:** 6 — Node, Express, Full-Stack Capstone
**Environment:** Node

## Explanation

No new concepts today — this is where Days 53–57 combine into one real,
persistent REST API: Express routing (Day 54), status codes and middleware
(Day 55), REST conventions (Day 56), and the JSON file store (Day 57).

### The layered structure

```
server.js         -- creates the app, mounts routers, starts listening
routes/
  notesRouter.js  -- defines /notes routes, calls into the store, sends responses
store.js          -- reads/writes data.json, knows nothing about HTTP
```
Each layer has one job:
- **`store.js`** — persistence only. No `req`/`res` anywhere in this file.
- **`notesRouter.js`** — HTTP concerns only (parsing `req`, choosing status
  codes, calling the store, shaping the JSON response). No direct `fs` calls.
- **`server.js`** — wiring: creates the app, applies global middleware,
  mounts routers.

This separation is exactly why Day 57 insisted persistence stay out of
route handlers — it lets each piece be reasoned about (and tested)
independently, and it's the shape the capstone (Days 59–60) scales up.

### Putting it together

```js
// store.js
function readAll() { /* ... */ }
function addItem(item) { /* ... */ }
module.exports = { readAll, addItem, /* ... */ };

// routes/notesRouter.js
const express = require('express');
const store = require('../store');
const router = express.Router();

router.get('/', (req, res) => {
  res.json(store.readAll());
});

router.post('/', (req, res) => {
  if (!req.body.text) {
    res.status(400).json({ error: 'text is required' });
    return;
  }
  const newNote = store.addItem({ id: Date.now(), text: req.body.text });
  res.status(201).json(newNote);
});

module.exports = router;

// server.js
const express = require('express');
const notesRouter = require('./routes/notesRouter');
const app = express();
app.use(express.json());
app.use('/notes', notesRouter);
app.listen(3000, () => console.log('running'));
```

### Testing a full API by hand

`curl` (or a browser for `GET`s) is enough for this course, but as APIs
grow, tools like **Postman** or **Insomnia** (GUI HTTP clients) or VS Code's
`.http`/REST Client extensions become worth learning — same underlying
requests, nicer for saving/replaying a whole collection of them.

## Worked Example

See [`examples/`](examples/) — a complete `/notes` CRUD API: `store.js`,
`routes/notesRouter.js`, `server.js`. Run with:

```bash
node day-58/examples/server.js
```
Try the full set: `GET /notes`, `GET /notes/:id`, `POST /notes`,
`PUT /notes/:id`, `DELETE /notes/:id` — and confirm `GET /notes` again
after a restart still shows your changes (persistence, Day 57).

## Exercises

Work in [`exercises/`](exercises/) — a `/contacts` CRUD API, same
three-layer structure as the example.

1. **Complete `store.js`** — `readAll`, `addItem`, `updateItem`,
   `removeItem` for contacts (`{ id, name, email }`).
2. **Complete `routes/contactsRouter.js`** — all five REST routes
   (`GET` list, `GET` one, `POST`, `PUT`, `DELETE`), calling into the store,
   correct status codes throughout (Day 56 conventions).
3. **Wire it up in `server.js`** — `express.json()`, mount the router under
   `/contacts`, start listening.
4. **Validate on create/update** — `400` if `name` or `email` is missing on
   `POST`; keep existing values on `PUT` if a field is omitted.
5. **Stretch: a search endpoint** — add `GET /contacts/search?name=...`
   returning contacts whose name includes the query (case-insensitive) —
   remember Day 54's routing-order gotcha: register this **before**
   `GET /:id`, or `'search'` gets treated as an `:id`.

Run with `node day-58/exercises/server.js` and test each route.

## Common Gotchas

- **Skipping the store layer "just this once"** — reaching into `fs`
  directly from a route handler because it's faster to write defeats the
  whole point of the separation, and makes the code harder to change later.
  Route handlers should only ever talk to the store's functions.
- **All of Days 54–57's gotchas apply here too, simultaneously** — route
  order, `req.body` needing `express.json()`, consistent status codes,
  read-modify-write via the store — this is the day they all have to work
  together correctly at once.
- **Forgetting to actually persist writes** (Day 57's gotcha) is easy to
  miss here specifically, since the in-memory response still *looks*
  correct to whoever's testing the API — only a restart reveals a missing
  `writeAll()` call.

## Solutions

See `solutions/` after attempting the exercises yourself.
