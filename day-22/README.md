# Day 22: Creating & Modifying Elements

**Module:** 3 — DOM & Browser
**Environment:** Browser — open the `.html` files in an actual browser.

## Explanation

Beyond selecting existing elements (Day 21), you can build and change the
page structure itself from JavaScript.

### Creating elements

```js
const li = document.createElement('li');
li.textContent = 'New item';
li.setAttribute('data-id', '42');
```
`createElement` makes a node that isn't attached to the page yet — you have
to explicitly insert it somewhere.

### Inserting elements

- `parent.appendChild(node)` — add as the last child (older, widely supported)
- `parent.append(node)` — like `appendChild`, but can take multiple
  arguments and plain strings too (modern, slightly more convenient)
- `parent.prepend(node)` — add as the first child
- `parent.insertBefore(newNode, referenceNode)` — insert before a specific
  existing child

### Removing elements

- `element.remove()` — removes the element itself (modern, simplest)
- `parent.removeChild(element)` — the older way, needs the parent

### Attributes vs. properties

- `element.setAttribute('data-id', '42')` / `getAttribute('data-id')` —
  works with any HTML attribute, including custom `data-*` ones.
- `element.id`, `element.className`, `element.dataset.id` — many common
  attributes also have a matching JS property; `dataset` in particular gives
  convenient access to all `data-*` attributes.

### Cloning

`element.cloneNode(true)` copies a node (`true` = deep copy, including
children) — useful for stamping out repeated structures like list templates.

## Worked Example

Open [`examples/index.html`](examples/index.html), which loads
[`examples/create-modify.js`](examples/create-modify.js) and builds a list
dynamically — open DevTools (F12) and watch both the page and the console.

## Exercises

Open [`exercises/index.html`](exercises/index.html) →
[`exercises/exercises.js`](exercises/exercises.js).

1. **Create and append** — create a `<li>` with text `'Learn the DOM'` and
   append it to the provided `<ul id="list">`.
2. **Prepend** — create another `<li>` and add it to the *top* of the same
   list with `prepend`.
3. **Remove** — select the first `<li>` in the list and remove it with
   `.remove()`.
4. **data-\* attributes** — create a `<li>` with a `data-priority="high"`
   attribute (via `setAttribute`), then read it back with `.dataset.priority`.
5. **Stretch: clone a template** — given one existing `<li class="template">`
   element, use `cloneNode(true)` to make two more copies with different text,
   and append them to the list.

## Common Gotchas

- **`appendChild`/`append` *move* an existing node rather than copying it.**
  `parent.appendChild(existingElement)` removes `existingElement` from
  wherever it currently is in the DOM and reattaches it under `parent`. If
  you want a copy instead, use `cloneNode()` first.
- **Rebuilding via `innerHTML = ...` destroys and recreates everything
  inside** — any event listeners attached directly to those old elements are
  gone, and things like input focus/scroll position reset. Prefer targeted
  `createElement`/`append`/`remove` when you're updating part of an existing,
  "live" UI (this becomes very relevant once you build the Day 29/30
  projects).
- **`setAttribute('class', ...)` vs `.classList`** — you *can* set the whole
  `class` attribute as a string, but `.classList.add/remove/toggle` (Day 21)
  is almost always what you actually want, since it doesn't clobber other
  classes already on the element.

## Solutions

See `solutions/` after attempting the exercises yourself.
