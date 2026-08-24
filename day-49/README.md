# Day 49: npm, Packages & What Bundlers Do

**Module:** 5 — OOP, Testing, Tooling
**Environment:** Node

## Explanation

You've been using `npm` since Phase 0 of this course (`npm install` set up
ESLint, then Jest) without a dedicated explanation — today fills that in
conceptually. Full Node/Express package usage comes in Module 6; this day
is about understanding what's actually happening.

### What npm is

**npm** (Node Package Manager) is two things: a huge public registry of
reusable JS packages, and the CLI tool (bundled with Node) that installs
them into your project.

### package.json — your project's manifest

This repo's root [`package.json`](../../package.json) is a real example:
```json
{
  "name": "learn-javascript-in-60-days",
  "scripts": { "lint": "eslint .", "test": "jest" },
  "devDependencies": { "eslint": "...", "jest": "..." }
}
```
- **`dependencies`** — packages your code needs *at runtime* (Module 6's
  Express, for example).
- **`devDependencies`** — packages only needed *while developing* (ESLint,
  Jest) — not required for the finished app to actually run.
- **`scripts`** — named shortcuts (`npm run lint`, `npm test`) for common
  commands, so you don't have to remember/retype the full ones.

### node_modules and package-lock.json

- `npm install` reads `package.json` and downloads everything (plus all of
  *their* dependencies, recursively) into a `node_modules/` folder — which
  is why it's always `.gitignore`d (Phase 0) rather than committed.
- `package-lock.json` records the **exact** resolved version of every
  package (including nested dependencies) that was actually installed —
  committed to the repo, so everyone (and CI) installs identical versions,
  not just "whatever matches the version range today."

### Semantic versioning (semver)

Package versions follow `MAJOR.MINOR.PATCH` (e.g. `4.2.1`):
- **PATCH** — bug fixes, safe to update automatically.
- **MINOR** — new features, backward-compatible.
- **MAJOR** — breaking changes, requires you to check what changed.

In `package.json`, `^4.2.1` means "any version compatible with 4.2.1" —
allows MINOR/PATCH updates automatically, but not a MAJOR bump.

### require vs. import (recap + when this matters)

This course's plain scripts use **CommonJS** (`require`/`module.exports`,
Day 8+ implicitly, formalized in Module 6) — Node's original module system.
Day 19 introduced **ES modules** (`import`/`export`) as the modern
standard. Packages you install can be published in either format (or both)
— rarely something you need to think about directly, but it's why you'll
occasionally see both `require(...)` and `import ... from ...` in different
real-world codebases.

### What a bundler actually does (conceptually)

Tools like **Webpack**, **Vite**, and **esbuild** exist to solve problems
this course has avoided by design (Phase 0/CLAUDE.md):
1. **Combining many files into fewer files** — a real app might `import`
   across dozens of small modules; a bundler traces all those imports and
   produces a small number of files a browser can load efficiently.
2. **Making `npm` packages usable in the browser** — many packages are
   written using Node's module system; a bundler translates that into
   something a `<script>` tag can run.
3. **Transforming modern/non-standard syntax** — via tools like Babel
   (often paired with a bundler), so code using very new JS features (or
   TypeScript, or JSX) still works in older browsers.
4. **Optimizing for production** — minifying (shrinking) code, removing
   unused exports ("tree-shaking"), splitting code into chunks loaded only
   when needed.

This course intentionally uses plain `<script>` tags with no bundler
(Module 3+) so nothing hides what the browser is actually doing — but real
projects beyond this size almost always reach for one. When you move on to
a framework (React, etc. — see the root README's "what's next"), a bundler
comes bundled into the standard tooling (e.g. Vite) and you'll rarely
configure one from scratch.

### npx — running a package without installing it globally

You've used this constantly (`npx eslint .`, `npx jest`) — `npx` runs a
package's CLI, using the locally installed version in `node_modules/.bin`
if present, or downloading it temporarily if not. Avoids needing every tool
installed globally on your machine.

## Worked Example

See [`examples/explore-package-json.js`](examples/explore-package-json.js)
— a small Node script that reads and reports on this repo's own
`package.json`, tying the concepts above to a real file. Run it with:

```bash
node day-49/examples/explore-package-json.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Read package.json programmatically** — use Node's `fs` module to read
   and `JSON.parse` this repo's root `package.json` (Day 37 skills), then
   log its `name` and `version`.
2. **List dependencies vs. devDependencies** — from the same parsed object,
   log the keys of `dependencies` and `devDependencies` separately (handle
   the case where `dependencies` might not exist).
3. **Semver comparison** — write `isPatchUpdate(oldVersion, newVersion)`
   that returns `true` if two `MAJOR.MINOR.PATCH` version strings differ
   only in the PATCH number (string splitting/parsing, Day 4 topics).
4. **Explain scripts** — log each entry in this repo's `scripts` field as
   `"npm run <name>" runs: <command>` (for `test`, log `"npm test"` instead,
   matching npm's actual shortcut).
5. **Stretch: a mini dependency tree thought exercise** — in a comment,
   write out (by hand, no code needed) what you'd expect to happen if
   Package A depends on Package B `^2.0.0`, and Package C also depends on
   Package B but `^1.0.0` — can npm satisfy both in one `node_modules`?
   (Hint: think about what `^` allows.)

## Common Gotchas

- **Committing `node_modules/`** bloats a repo enormously and is
  unnecessary — anyone can regenerate it from `package.json` +
  `package-lock.json` with `npm install`. This is exactly why Phase 0 set
  up `.gitignore` for it.
- **Deleting `package-lock.json` "to fix an install issue"** throws away the
  exact-version guarantee for everyone else on the project — it can fix a
  local problem while quietly changing what versions get installed
  elsewhere. Prefer more targeted fixes when possible.
- **Assuming a bundler is required to write real JS** — it isn't; this
  entire course runs without one. Bundlers solve *scale* problems (many
  files, browser compatibility, optimization) — they're not what makes
  JavaScript "real."

## Solutions

See `solutions/` after attempting the exercises yourself.
