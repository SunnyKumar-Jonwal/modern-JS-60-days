# Day 21: The DOM Tree & Selecting Elements

**Module:** 3 — DOM & Browser
**Environment:** Browser — open the `.html` files in an actual browser. These
scripts use `document`, which doesn't exist in Node.

## Explanation

The **DOM (Document Object Model)** is how the browser represents an HTML
page as a tree of objects that JavaScript can read and change. Every tag
becomes a **node** in that tree; `document` is the root object you use to
reach into it.

```html
<div id="app">
  <p class="greeting">Hello</p>
</div>
```
becomes a tree: `document` → `html` → `body` → `div#app` → `p.greeting`.

### Selecting elements

Modern code mostly uses two methods:

- **`document.querySelector(cssSelector)`** — returns the **first** matching
  element, or `null` if none matches. Takes any valid CSS selector
  (`'#app'`, `'.greeting'`, `'div > p'`).
- **`document.querySelectorAll(cssSelector)`** — returns **all** matching
  elements as a `NodeList`.

Older, more specific selectors still show up in real code:
- `document.getElementById('app')` — fastest, ID only, no `#`.
- `document.getElementsByClassName('greeting')` — returns a **live**
  `HTMLCollection` (see Gotchas).
- `document.getElementsByTagName('p')` — also live.

### Reading and changing content

Once you have an element, common properties:
- `.textContent` — the raw text inside (safe, no HTML parsing)
- `.innerHTML` — the HTML markup inside (can inject real tags — powerful, but
  see the Day 26/security note about untrusted input)
- `.value` — for form inputs (Day 25)
- `.style.propertyName` — inline CSS (camelCase: `style.backgroundColor`)
- `.classList.add/remove/toggle('className')` — the preferred way to change
  styling by toggling CSS classes rather than inline styles

## Worked Example

Open [`examples/index.html`](examples/index.html) in a browser (double-click
it, or use your editor's live server). It loads
[`examples/select.js`](examples/select.js), which selects several elements on
the page and logs what it found — open your browser's DevTools console
(F12) to see the output, and watch the page itself for the visible changes
the script makes.

## Exercises

Open [`exercises/index.html`](exercises/index.html), which loads
[`exercises/exercises.js`](exercises/exercises.js) — fill in the TODOs there.

1. **Select by ID** — select the element with id `title` and log its
   `.textContent`.
2. **Select by class, first match** — use `querySelector` to select the
   first `.item` and change its `.textContent`.
3. **Select all matches** — use `querySelectorAll('.item')` to select every
   `.item`, and log how many were found.
4. **classList** — select the element with id `box` and use `.classList.add`
   to give it a class called `highlighted` (see the provided CSS for what
   that does visually).
5. **Stretch: handle a missing element** — try `querySelector('#does-not-exist')`,
   log the result, and write an `if` that safely handles it being `null`
   instead of crashing.

## Common Gotchas

- **`querySelector`/`getElementById` return `null` when nothing matches** —
  not `undefined`, not an error. Calling `.textContent` on that `null`
  throws `Cannot read properties of null`. Always check before using the
  result if the element might not exist.
- **`getElementsByClassName`/`getElementsByTagName` return *live*
  collections** — they automatically update if the DOM changes later.
  `querySelectorAll` returns a **static** snapshot — it won't update even if
  you add matching elements afterward.
- **A `NodeList` (from `querySelectorAll`) has `.forEach`, but isn't a real
  array** — `.map`/`.filter`/`.reduce` aren't available on it directly.
  Convert with `Array.from(nodeList)` or `[...nodeList]` (spread, Day 19) if
  you need those.

## Solutions

See `solutions/` after attempting the exercises yourself.
