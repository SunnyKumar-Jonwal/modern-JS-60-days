# Day 60: Capstone Part 2 — Frontend & Wire-up

**Module:** 6 — Node, Express, Full-Stack Capstone (capstone, part 2 of 2)
**Environment:** Node + Browser

## Explanation

Yesterday's backend is a complete, working REST API — but nothing's
looking at it yet. Today builds the frontend: a vanilla-JS page (Module 3's
DOM/events/delegation, Module 4's `fetch`/async-await/loading states) that
does real create/read/update/delete against yesterday's server. No
framework, no build step — the same plain-script approach this whole
course has used since Day 21, now talking to a real backend instead of
`localStorage`.

This is the last new content in the course — everything here is applying
skills you already have, combined, against a real full-stack app.

See [`../day-59/capstone/README.md`](../day-59/capstone/README.md) for the
full spec covering both days.

## What to build today

Working inside [`../day-59/capstone/client/`](../day-59/capstone/client/)
(same capstone folder Day 59's server already serves as static files):

1. **`index.html`** — a form to add a task, a list container, a status
   area for loading/error states — same shape as Day 30's To-Do app.
2. **`app.js`**, following the Day 29 state → render pattern:
   - **Load** — on page load, `fetch('/tasks')` (a **relative** URL — the
     page is served *by* the same Express server, Day 59's
     `express.static`, so there's no other origin to worry about, no CORS)
     and render the list. Show a loading state while it's in flight
     (Day 39).
   - **Render** — one function rebuilds the `<ul>` from the current task
     array — never hand-edit the list outside this function.
   - **Add** — the form's `submit` handler `POST`s `{ title }`, then either
     re-fetches the whole list or appends the returned task directly, and
     re-renders.
   - **Toggle** — one delegated click listener (Day 24) on the list handles
     every checkbox, calling `PATCH /tasks/:id/toggle`, then re-renders
     from the response.
   - **Delete** — same delegated listener handles delete buttons, calling
     `DELETE /tasks/:id`, then removes it from the local state and
     re-renders.
   - **Errors** — any failed request shows a message in the status area
     (Day 35/39 patterns) instead of silently doing nothing.

## Running the whole capstone

```bash
node day-59/capstone/server/server.js
```
Then open **http://localhost:3000** in a browser — one server, one command,
serving both the API and the page. Add a task, refresh the page (confirms
the backend's persistence, Day 57), toggle it done, delete it.

## Common Gotchas

- **Absolute vs. relative fetch URLs** — since the frontend is served *by*
  the same Express app it's calling, `fetch('/tasks')` (relative) just
  works. Writing `fetch('http://localhost:3000/tasks')` would also work
  here, but breaks the moment the app is deployed anywhere else — relative
  URLs are the right default when frontend and backend are served together
  like this.
- **Forgetting to re-render after every state-changing request** — exactly
  Day 29's gotcha, now with the added twist that the "state change" comes
  back from an `await`ed network call, not a synchronous function — the
  re-render has to happen *after* the response arrives, not before.
- **Not handling the fetch error path** — if the server isn't running (or
  crashes), a frontend with no `.catch()`/`try-catch` around its `fetch`
  calls just does nothing visible, leaving someone staring at a page that
  looks broken with zero explanation.

## You're done

That's the full 60 days — from `console.log('Hello, JavaScript!')` on
Day 1 to a real, persistent, full-stack app you built and understand end to
end. See the root [`README.md`](../README.md)'s "what's next" section for
where to go from here, and
[`interview-question-bank.md`](../interview-question-bank.md) for a review
pass over the whole course.
