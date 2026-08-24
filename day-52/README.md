# Day 52: Working with npm Packages

**Module:** 6 — Node, Express, Full-Stack Capstone
**Environment:** Node

## Explanation

Day 49 covered `npm` conceptually. Today's about actually depending on and
using a real package — this repo's root
[`package.json`](../../package.json) now lists `express` as a real
**dependency** (not just a `devDependency`), ready for Day 53.

### Adding a dependency

```bash
npm install express       # adds to "dependencies", installs into node_modules
npm install --save-dev jest  # adds to "devDependencies" instead (--save-dev / -D)
```
Since this course keeps one root `package.json` for the whole repo (Phase 0),
this was already done for you — but this is the command you'd run in any
new project.

### Requiring a package vs. a local file

```js
const express = require('express');       // no './' — Node looks in node_modules/
const { add } = require('./math');         // starts with './' or '../' — a local file
```
Node's `require` resolution: a bare name with no `./`/`../` prefix searches
`node_modules/` (walking up parent directories if needed); a path starting
with `./` or `../` is always a local file relative to the current file
(Day 51).

### Reading a package's docs before using it

Every npm package has documentation (usually on npmjs.com, or its GitHub
README) showing exactly how to `require`/`import` it and what its exported
API looks like — reading it first is much faster than guessing. Express's
own docs (referenced properly starting Day 53) are a good example of this
habit.

### Checking what's installed

```bash
npm list --depth=0     # top-level packages actually in package.json
npm outdated            # which installed versions are behind the latest
```

### Uninstalling

```bash
npm uninstall some-package
```
Removes it from `package.json` and `node_modules/`.

## Worked Example

See [`examples/using-express.js`](examples/using-express.js) — a minimal
script that `require`s Express (already installed at the repo root) just to
inspect what it exports, without building a server yet (that's Day 53). Run
with:

```bash
node day-52/examples/using-express.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Require a built-in vs. a package** — `require('path')` (built-in, Day
   51) and `require('express')` (installed package) in the same file; log
   `typeof` each to confirm both resolve to something usable.
2. **Inspect a package's shape** — log `typeof express` and
   `Object.keys(express)` (or a sample of them) to see what Express actually
   exports, without creating a server yet.
3. **Read this repo's actual installed version** — using Day 49/51 skills
   (`fs`, `path`, `JSON.parse`), read
   `node_modules/express/package.json` and log its `version` field — the
   *exact* installed version, which may differ slightly from the `^` range
   in the root `package.json`.
4. **A package that doesn't exist** — attempt to `require('not-a-real-package')`
   inside a `try/catch`, and log the caught error's message (this is exactly
   the error you'll see if you forget to run `npm install`).
5. **Stretch: compare declared vs. installed** — combine exercises 1–3:
   read the root `package.json`'s declared Express version range and the
   actually-installed version from `node_modules/express/package.json`, and
   log both side by side.

## Common Gotchas

- **Forgetting to run `npm install` after cloning a repo** (or after
  `package.json` changes) is the single most common "why doesn't this work"
  moment in any Node project — `require('express')` throws
  `Cannot find module 'express'` until `node_modules/` actually has it.
- **A bare `require('name')` never means a local file** — even if you have
  a local file that happens to also be named `express.js`, `require('express')`
  looks in `node_modules/` first; you'd need `require('./express')` to force
  a local file.
- **The `^` in `package.json` is a *range*, not the exact version.** Two
  people running `npm install` on the same `package.json` at different
  times can end up with slightly different PATCH/MINOR versions unless
  `package-lock.json` is respected (Day 49) — `npm ci` (rather than
  `npm install`) installs exactly what the lockfile specifies, useful in CI.

## Solutions

See `solutions/` after attempting the exercises yourself.
