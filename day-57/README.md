# Day 57: Persistence Layer (JSON File Store)

**Module:** 6 — Node, Express, Full-Stack Capstone
**Environment:** Node

## Explanation

Every server so far has stored data in a plain in-memory array
(`let books = [...]`) — real, but gone the instant the server restarts.
Today adds real **persistence**: data survives a restart, saved to disk.

This course uses a **JSON file store** — reading/writing a `.json` file
with `fs`, combining skills you already have (Day 37's JSON, Day 49/51's
`fs`/`path`) — rather than a database, to keep dependencies at zero for
this piece. The *pattern* (a data-access layer your routes call into,
instead of touching storage directly) is the same one a real database
library gives you — this is a legitimate, if simple, way real small tools
and prototypes actually persist data.

### The data-access layer pattern

Keep file I/O **out of your route handlers** — wrap it in its own module
with a small, clear API:
```js
// store.js
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'data.json');

function readAll() {
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

function writeAll(items) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2));
}

module.exports = { readAll, writeAll };
```
Routes then call `readAll()`/`writeAll()` instead of touching `fs`
directly — if you ever swap in a real database later, only `store.js`
needs to change, not every route.

### Synchronous vs. asynchronous fs

- `fs.readFileSync`/`fs.writeFileSync` — **block** the whole Node process
  until the file operation finishes. Simpler to reason about, fine for a
  small local file and a learning project like this one.
- `fs.promises.readFile`/`fs.promises.writeFile` (or callback-based
  `fs.readFile`) — **non-blocking**, the standard choice for production
  servers under real load, since a blocked event loop (Day 36!) can't
  handle any other request while a sync file operation runs.

This course uses the synchronous versions for simplicity, but the async
versions are a straightforward `await` swap once you're comfortable —
worth trying as a stretch exercise.

### Read-modify-write

Every "update" against a JSON file store follows the same shape: **read**
the current full array, **modify** it in memory (find/filter/map — Module
2 skills), **write** the whole thing back:
```js
function addItem(newItem) {
  const items = readAll();
  items.push(newItem);
  writeAll(items);
  return newItem;
}
```
There's no "update just one record" at the file level — you're always
rewriting the entire file. Fine at small scale (this course's projects);
exactly the kind of limitation a real database is built to solve.

## Worked Example

See [`examples/store.js`](examples/store.js) and
[`examples/demo.js`](examples/demo.js). Run with:

```bash
node day-57/examples/demo.js
```
then look at [`examples/data.json`](examples/data.json) — it'll be
created/updated by the script. Run the script again — the data persists
from the previous run.

## Exercises

Work in [`exercises/store.js`](exercises/store.js) — a store for notes.

1. **readAll/writeAll** — implement both, following the pattern above (a
   fresh/missing file should behave like an empty array, not crash).
2. **addNote(text)** — reads all, appends `{ id, text }` (auto-incrementing
   id), writes all, returns the new note.
3. **removeNote(id)** — reads all, filters out the matching id, writes all.
4. **updateNote(id, newText)** — reads all, finds and updates the matching
   note's `text`, writes all, returns the updated note (or `null` if not
   found).
5. **Stretch: don't crash on a corrupted file** — if the JSON file exists
   but contains invalid JSON (simulate this by writing bad content to it),
   `readAll()` should catch the `JSON.parse` error and return `[]` instead
   of crashing the whole program.

Run [`exercises/demo.js`](exercises/demo.js)
(`node day-57/exercises/demo.js`) to exercise your store functions and see
[`exercises/data.json`](exercises/data.json) get created and updated.

## Common Gotchas

- **Forgetting the "missing file" case** — the very first time a store is
  used, its `.json` file doesn't exist yet; `readAll()` needs to handle
  that gracefully (return `[]`), not throw `ENOENT`.
- **Read-modify-write races** — if two requests try to modify the file at
  almost the same time, the second `writeAll()` can overwrite the first
  request's change (since each request reads the *old* full file before
  either has written back). Not something this course's simple projects hit
  in practice, but the exact kind of problem a real database's transactions
  solve.
- **Forgetting to actually call `writeAll()`** after modifying the in-memory
  array — a very easy step to accidentally skip, and the bug is silent: the
  server *looks* like it worked (the in-memory data is right) but a restart
  reveals nothing was actually saved.

## Solutions

See `solutions/` after attempting the exercises yourself.
