// Day 49 Exercises
// Fill in each TODO, then run: node day-49/exercises/exercises.js

const fs = require('fs');
const path = require('path');

// 1. Read package.json programmatically
function readRepoPackageJson() {
  // TODO: build the path to the repo root package.json with path.join and
  // __dirname, read it with fs.readFileSync, JSON.parse it, log name + version
}

// 2. List dependencies vs devDependencies
function listDependencyKeys(pkg) {
  // TODO: log Object.keys of pkg.dependencies and pkg.devDependencies,
  // defaulting to {} if either is missing
}

// 3. Semver comparison
function isPatchUpdate(oldVersion, newVersion) {
  // TODO: return true if only the PATCH number differs
}

// 4. Explain scripts
function explainScripts(pkg) {
  // TODO: for each entry in pkg.scripts, log
  // `"npm run <name>" runs: <command>` (or "npm test" for the test script)
}

// 5. Stretch: answer in a comment here, no code needed.
// TODO: can npm satisfy Package A needing B ^2.0.0 and Package C needing
// B ^1.0.0 in one node_modules? Why or why not?

readRepoPackageJson();
console.log('isPatchUpdate("1.0.0", "1.0.3"):', isPatchUpdate('1.0.0', '1.0.3'));
console.log('isPatchUpdate("1.0.0", "2.0.0"):', isPatchUpdate('1.0.0', '2.0.0'));
