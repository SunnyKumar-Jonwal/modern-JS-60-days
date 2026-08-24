# Capstone: Task Manager

**Spans Days 59–60.** A real full-stack app: an Express + JSON-file REST API
(Day 59) and a vanilla-JS frontend that performs real create/read/update/delete
against it (Day 60) — served together from one Express process.

## Structure

```
capstone/
├── server/
│   ├── server.js           Creates the app, mounts /tasks, serves client/
│   ├── store.js            JSON-file persistence (Day 57 pattern)
│   ├── data.json           Created automatically on first write (gitignored)
│   └── routes/
│       └── tasksRouter.js  Full REST for /tasks + PATCH /:id/toggle
└── client/
    ├── index.html           Form, task list, status area
    └── app.js               fetch-based CRUD, state → render pattern
```

## Data shape

```json
{ "id": 1, "title": "Write capstone", "done": false }
```

## API reference

| Method | Path | Body | Success | Notes |
|---|---|---|---|---|
| GET | `/tasks` | — | `200` array | all tasks |
| GET | `/tasks/:id` | — | `200` task | `404` if missing |
| POST | `/tasks` | `{ title }` | `201` task | `400` if `title` missing; `done` defaults `false` |
| PUT | `/tasks/:id` | `{ title?, done? }` | `200` task | `404` if missing; omitted fields unchanged |
| PATCH | `/tasks/:id/toggle` | — | `200` task | flips `done`; `404` if missing |
| DELETE | `/tasks/:id` | — | `204` | `404` if missing |

## Running it

Dependencies are already installed at the repo root (`npm install`, once,
from the repo root — `express` is a root `dependencies` entry, Day 52).

```bash
node day-59/capstone/server/server.js
```
Then open **http://localhost:3000** — the same server serves the API
(`/tasks/...`) and the static frontend (`index.html`, `app.js`) together,
so there's no separate frontend dev server and no CORS to configure.
Stop it with Ctrl+C.

`data.json` is created next to `store.js` on the first write and persists
between runs — delete it if you want to reset to an empty task list.

## How the two days map to this folder

- **[Day 59](../../day-59/README.md)** builds everything under `server/`.
- **[Day 60](../../day-60/README.md)** builds everything under `client/`
  and wires it up to the server you already built.

There's no separate `solutions/` folder for the capstone — this *is* the
reference implementation. If you're building your own version alongside it,
treat this folder as the answer key once you're done (or stuck).
