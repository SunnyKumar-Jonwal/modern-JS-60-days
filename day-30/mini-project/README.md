# Mini-Project: To-Do App

**Environment:** Browser

## Overview

A to-do list that persists across page reloads — add tasks, mark them done,
delete them, filter the view, and everything survives a refresh via
`localStorage`.

## Requirements

Build the app in [`starter/app.js`](starter/app.js) against the provided
[`starter/index.html`](starter/index.html):

1. **Add a task** — typing into the text input and submitting the form (or
   clicking "Add") adds a new task object `{ id, text, done: false }` to
   state, clears the input, and re-renders.
2. **Render from state** — one `render()` function is the only place that
   touches the task list's DOM; it clears and rebuilds `<li>` elements from
   the current state array, so the on-screen list is never edited directly
   anywhere else.
3. **Toggle complete** — clicking a task's checkbox toggles its `done` flag
   and re-renders; done tasks get a `done` CSS class (already styled with a
   strikethrough in the provided CSS).
4. **Delete a task** — clicking a task's "×" button removes it from state and
   re-renders. Both the checkbox and delete button should work through
   **one delegated listener** on the list (Day 24), since tasks are created
   dynamically.
5. **Persist to localStorage** — save the task array after every change, and
   load it back when the page starts, so a reload doesn't lose the list.
6. **Task count** — keep a `<p id="taskCount">` showing how many tasks are
   *not yet done* ("3 tasks remaining").

## Stretch Goal

Add a **filter**: three buttons/links — "All", "Active", "Completed" — that
change which tasks `render()` shows (without deleting anything from state).
Keep the currently selected filter highlighted.

## Running it

Open `starter/index.html` in a browser as you build it, and
`solution/index.html` for the reference implementation.
