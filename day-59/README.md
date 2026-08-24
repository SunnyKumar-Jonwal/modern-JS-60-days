# Day 59: Capstone Part 1 — Backend

**Module:** 6 — Node, Express, Full-Stack Capstone (capstone, part 1 of 2)
**Environment:** Node

## Explanation

This is it — the course capstone. Two days, one project: a **Task Manager**
with a real Express + JSON-file-persisted REST API (today) and a vanilla-JS
frontend that actually calls it, doing real create/read/update/delete
(Day 60). Everything from Module 6 — and honestly, most of the whole
course — comes together here.

Today's job: build the complete backend. No new concepts — this is Day 58's
three-layer structure (store / router / server), applied to a `/tasks`
resource with one addition: a dedicated `PATCH /tasks/:id/toggle` route for
flipping a task's `done` state, since that's the single most common action
a task manager UI needs (Day 60 will use it constantly).

See [`capstone/README.md`](capstone/README.md) for the full spec — data
shape, every route, and exactly how the two days fit together.

## What to build today

Working inside [`capstone/server/`](capstone/server/):

1. **`store.js`** — same JSON-file persistence pattern as Days 57–58:
   `readAll`, `getById`, `addItem`, `updateItem`, `removeItem`.
2. **`routes/tasksRouter.js`** — full REST for `/tasks`:
   - `GET /` — list all tasks
   - `GET /:id` — one task, `404` if missing
   - `POST /` — create (`{ title }`, `done` defaults to `false`), `400` if
     `title` missing, `201` on success
   - `PUT /:id` — update a task's fields, `404` if missing
   - `PATCH /:id/toggle` — flip `done`, `404` if missing (**register this
     before `GET /:id`** — Day 54's routing-order gotcha applies to any
     method matching `/:id`-shaped paths)
   - `DELETE /:id` — remove, `204` on success, `404` if missing
3. **`server.js`** — `express.json()`, mount the router under `/tasks`,
   **also** `express.static(...)` the `client/` folder (Day 60 will put the
   frontend there) so one server serves both the API and the page —
   avoiding any CORS setup entirely.

## Verifying today's work

```bash
node day-59/capstone/server/server.js
```
Then, with `curl` (the frontend doesn't exist until tomorrow):
```bash
curl http://localhost:3000/tasks
curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d "{\"title\":\"Write capstone\"}"
curl -X PATCH http://localhost:3000/tasks/1/toggle
curl -X DELETE http://localhost:3000/tasks/1
```
Confirm every route responds with the right status code and shape, and that
`data.json` (created next to `store.js`) actually persists across a
restart.

## Common Gotchas

Every Day 54–58 gotcha applies here, at once, for real — route order
(`/toggle` before `/:id`), `express.json()` before routes that read
`req.body`, consistent status codes, and remembering to actually persist
writes through the store. This day is where all of it has to hold together
correctly, simultaneously, for the first time.

## Tomorrow

Day 60 builds the frontend in `capstone/client/` and wires it up to what
you built today — see [`day-60/README.md`](../day-60/README.md) when ready.
