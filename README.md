# Learn JavaScript in 60 Days

A self-paced, project-driven path from "what is JavaScript?" to a full-stack app
you built and can explain line by line. No frameworks, no build tools, no magic —
just JavaScript, the DOM, Node, and enough Express to ship something real.

Each day lives in its own folder with a lesson, worked examples, exercises, and
solutions. Six 10-day modules build on each other; four of them end in a
mini-project, and the course closes with a full-stack capstone.

Licensed under the [MIT License](LICENSE) — © 2026 SunnyKumar Jonwal.

## Roadmap

| Day | Topic | Module | Environment | Mini-project? |
|---|---|---|---|---|
| 1 | What is JavaScript? History & How JS Engines Work | 1 — Fundamentals | Node | |
| 2 | Syntax, Statements & Comments | 1 — Fundamentals | Node | |
| 3 | Variables: var, let, const | 1 — Fundamentals | Node | |
| 4 | Data Types | 1 — Fundamentals | Node | |
| 5 | Operators | 1 — Fundamentals | Node | |
| 6 | Control Flow (if/else, switch) | 1 — Fundamentals | Node | |
| 7 | Loops | 1 — Fundamentals | Node | |
| 8 | Functions | 1 — Fundamentals | Node | |
| 9 | Scope | 1 — Fundamentals | Node | |
| 10 | Hoisting | 1 — Fundamentals | Node | |
| 11 | Arrays Deep Dive | 2 — Arrays, Objects, Closures, ES6+ | Node | |
| 12 | Objects Deep Dive | 2 — Arrays, Objects, Closures, ES6+ | Node | |
| 13 | Higher-Order Functions: forEach & map | 2 — Arrays, Objects, Closures, ES6+ | Node | |
| 14 | Higher-Order Functions: filter & reduce | 2 — Arrays, Objects, Closures, ES6+ | Node | |
| 15 | Closures | 2 — Arrays, Objects, Closures, ES6+ | Node | |
| 16 | The `this` Keyword | 2 — Arrays, Objects, Closures, ES6+ | Node | |
| 17 | Arrow Functions | 2 — Arrays, Objects, Closures, ES6+ | Node | |
| 18 | Destructuring & Template Literals | 2 — Arrays, Objects, Closures, ES6+ | Node | |
| 19 | Spread & Rest, ES Modules | 2 — Arrays, Objects, Closures, ES6+ | Node | |
| 20 | **Mini-Project: Data Processing Tool** | 2 — Arrays, Objects, Closures, ES6+ | Node | ✅ |
| 21 | The DOM Tree & Selecting Elements | 3 — DOM & Browser | Browser | |
| 22 | Creating & Modifying Elements | 3 — DOM & Browser | Browser | |
| 23 | Event Handling Basics | 3 — DOM & Browser | Browser | |
| 24 | Event Bubbling, Delegation & Propagation | 3 — DOM & Browser | Browser | |
| 25 | Working with Forms | 3 — DOM & Browser | Browser | |
| 26 | Form Validation | 3 — DOM & Browser | Browser | |
| 27 | localStorage & sessionStorage | 3 — DOM & Browser | Browser | |
| 28 | Intro to fetch() & Browser APIs | 3 — DOM & Browser | Browser | |
| 29 | Building a Dynamic UI | 3 — DOM & Browser | Browser | |
| 30 | **Mini-Project: To-Do App** | 3 — DOM & Browser | Browser | ✅ |
| 31 | Callbacks & Callback Hell | 4 — Asynchronous JavaScript | Node | |
| 32 | Introducing Promises | 4 — Asynchronous JavaScript | Node | |
| 33 | Chaining Promises & Combinators | 4 — Asynchronous JavaScript | Node | |
| 34 | async/await | 4 — Asynchronous JavaScript | Node | |
| 35 | Error Handling in Async Code | 4 — Asynchronous JavaScript | Node | |
| 36 | The Event Loop Explained | 4 — Asynchronous JavaScript | Node | |
| 37 | Working with JSON | 4 — Asynchronous JavaScript | Node | |
| 38 | Fetching Real Data from APIs | 4 — Asynchronous JavaScript | Browser | |
| 39 | Loading States & UX in Async UIs | 4 — Asynchronous JavaScript | Browser | |
| 40 | **Mini-Project: Weather App** | 4 — Asynchronous JavaScript | Browser | ✅ |
| 41 | Prototypes & Prototypal Inheritance | 5 — OOP, Testing, Tooling | Node | |
| 42 | ES6 Classes | 5 — OOP, Testing, Tooling | Node | |
| 43 | Class Inheritance & super | 5 — OOP, Testing, Tooling | Node | |
| 44 | Module & Factory Patterns | 5 — OOP, Testing, Tooling | Node | |
| 45 | Intro to Testing with Jest | 5 — OOP, Testing, Tooling | Node | |
| 46 | Writing More Jest Tests | 5 — OOP, Testing, Tooling | Node | |
| 47 | Debugging with Browser DevTools | 5 — OOP, Testing, Tooling | Browser | |
| 48 | Debugging with node --inspect | 5 — OOP, Testing, Tooling | Node | |
| 49 | npm, Packages & What Bundlers Do | 5 — OOP, Testing, Tooling | Node | |
| 50 | **Mini-Project: OOP Simulation (+ Jest tests)** | 5 — OOP, Testing, Tooling | Node | ✅ |
| 51 | The Node.js Runtime & Module System | 6 — Node, Express, Capstone | Node | |
| 52 | Working with npm Packages | 6 — Node, Express, Capstone | Node | |
| 53 | Building Your First Express Server | 6 — Node, Express, Capstone | Node | |
| 54 | Routing in Express | 6 — Node, Express, Capstone | Node | |
| 55 | Request/Response, Status Codes & Middleware | 6 — Node, Express, Capstone | Node | |
| 56 | REST API Design Basics | 6 — Node, Express, Capstone | Node | |
| 57 | Persistence Layer (SQLite / JSON store) | 6 — Node, Express, Capstone | Node | |
| 58 | Wiring Up a Full CRUD API | 6 — Node, Express, Capstone | Node | |
| 59 | **Capstone Part 1: Backend** | 6 — Node, Express, Capstone | Node | ✅ |
| 60 | **Capstone Part 2: Frontend & Wire-up** | 6 — Node, Express, Capstone | Node + Browser | ✅ |

Also included: [`interview-question-bank.md`](interview-question-bank.md) — 25–30
common JS interview questions with explained answers, covering the whole course
(added in Module 6).

## Prerequisites

- **Node.js** (v18+). Download from [nodejs.org](https://nodejs.org) or install
  via a version manager (`nvm`, `fnm`). Verify with:
  ```bash
  node --version
  npm --version
  ```
- **A code editor** — [VS Code](https://code.visualstudio.com/) is a solid free
  choice.
- **A modern browser** — Chrome, Firefox, or Edge, for Module 3+ Browser-environment
  days and their built-in DevTools.
- No prior JavaScript needed, but basic programming familiarity (variables, loops,
  functions in *any* language) will help you move faster.

## How to use this repo

1. Clone or download the repo, then run `npm install` at the root once Module 5
   introduces Jest (day-45 onward needs it; earlier days have zero dependencies).
2. Work through folders in order: `day-01`, `day-02`, … `day-60`.
3. Each day's `README.md` is self-contained: read the explanation, run the
   `examples/`, then attempt everything in `exercises/` before checking
   `solutions/`.
4. **Node-environment** days: run examples directly —
   ```bash
   node day-01/examples/hello.js
   ```
5. **Browser-environment** days: open the day's `.html` file directly in your
   browser (double-click it, or use your editor's "Open with Live Server" /
   similar), *not* with `node`.
6. Track your progress with [`PROGRESS.md`](PROGRESS.md).
7. Optional: run `npm run lint` to check your own exercise code against the same
   ESLint rules the course examples follow.

## What's next after this course

By Day 60 you'll have written vanilla JS across the browser and Node, built a REST
API, and shipped a small full-stack app — the exact foundation frameworks are built
on top of. Natural next steps:

- **React** (or Vue/Svelte) — component-based UI; your DOM and event-handling
  knowledge from Module 3 transfers directly.
- **TypeScript** — adds static typing on top of everything you learned here.
- **A backend framework beyond raw Express** — NestJS, Fastify — once you've felt
  what Express does by hand.
- **A real database** — Postgres/MongoDB, replacing the lightweight persistence
  layer from Module 6.

Frameworks are out of scope for this course on purpose: everything above gets much
easier once the fundamentals aren't a mystery.
