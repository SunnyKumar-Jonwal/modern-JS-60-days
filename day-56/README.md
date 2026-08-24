# Day 56: REST API Design Basics

**Module:** 6 — Node, Express, Full-Stack Capstone
**Environment:** Node

## Explanation

Days 53–55 covered Express mechanics. Today's about the **conventions** —
**REST** (REpresentational State Transfer) — that make an API predictable to
use, even for someone who's never seen your code.

### Resources and nouns, not verbs

A REST API is organized around **resources** (nouns) — `/books`, `/users`,
`/orders` — not actions (`/getBooks`, `/createUser`). The **HTTP method**
expresses the action:

| Method | Path | Meaning |
|---|---|---|
| `GET` | `/books` | List all books |
| `GET` | `/books/:id` | Get one book |
| `POST` | `/books` | Create a new book |
| `PUT` | `/books/:id` | Replace a book entirely |
| `PATCH` | `/books/:id` | Update part of a book |
| `DELETE` | `/books/:id` | Delete a book |

This table — one resource, five/six standard operations — is the exact
shape Day 58's full CRUD API and the capstone (Days 59–60) implement.

### PUT vs. PATCH

- **`PUT`** replaces the *entire* resource — the client sends the complete
  new representation; any field not included is conceptually gone/reset.
- **`PATCH`** updates *part* of it — only the fields sent are changed,
  everything else on the existing resource stays as-is.
In practice, many simple APIs (including this course's, for simplicity) use
`PUT` for partial updates too — worth knowing the "correct" distinction
even if a given project relaxes it.

### Status codes, applied to REST specifically (building on Day 55)

- `GET`/`PUT`/`PATCH` success → `200 OK`
- `POST` success (created something) → `201 Created`
- `DELETE` success → `200 OK` (with a body) or `204 No Content` (without)
- Resource doesn't exist → `404 Not Found`
- Bad input (missing required field, wrong type) → `400 Bad Request`

### Nesting resources

A resource that "belongs to" another can be nested in the URL:
```
GET /users/42/orders       # all orders belonging to user 42
GET /users/42/orders/7     # one specific order (7) belonging to user 42
```
Don't nest more than one or two levels deep — it gets unwieldy fast; a flat
`/orders?userId=42` (query filtering) is often more practical past that.

### Response shape consistency

Pick a consistent shape for success and error responses across your whole
API, rather than improvising per-route:
```js
// success
res.json({ data: book });
// or, simpler and also common:
res.json(book);

// error — pick ONE shape and use it everywhere
res.status(404).json({ error: 'Book not found' });
```
Consistency here is what makes an API's *client* code simpler to write —
it can handle errors and successes the same way for every endpoint.

## Worked Example

See [`examples/server.js`](examples/server.js) — a `/books` resource
following every convention above (in-memory array, no persistence yet —
that's Day 57). Run with:

```bash
node day-56/examples/server.js
```

## Exercises

Work in [`exercises/server.js`](exercises/server.js) — a `/tasks` resource.

1. **GET /tasks and GET /tasks/:id** — list all, and get one by id (404 if
   missing).
2. **POST /tasks** — create a new task (`400` if `title` is missing),
   respond `201` with the created task.
3. **PUT /tasks/:id** — replace a task's fields (`404` if missing).
4. **DELETE /tasks/:id** — remove a task, respond `204` (no body) on
   success, `404` if it didn't exist.
5. **Stretch: consistent error shape** — make sure every error response
   across all five routes uses the exact same `{ error: '...' }` shape.

Test with `curl` or a browser (`GET` routes only work directly in a browser
address bar — the others need `curl -X POST/PUT/DELETE`).

## Common Gotchas

- **Using `GET` for actions that change data** — a `GET` request should
  never create/modify/delete anything (browsers, proxies, and crawlers can
  all trigger `GET` requests without the user's explicit intent — e.g.
  prefetching). Mutations always belong on `POST`/`PUT`/`PATCH`/`DELETE`.
- **Inconsistent error shapes** — `{ error: '...' }` on one route and
  `{ message: '...' }` on another forces API consumers to special-case
  every endpoint instead of handling errors generically.
- **Returning `200` for a failed operation** — a client checking `response.ok`
  (Day 28's pattern) needs the status code to be accurate; a `200` with an
  error message buried in the body defeats that entirely.

## Solutions

See `solutions/` after attempting the exercises yourself.
