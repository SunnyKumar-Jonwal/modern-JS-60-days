// Day 52 Exercises
// Fill in each TODO, then run: node day-52/exercises/exercises.js

const path = require('path');
const fs = require('fs');
const express = require('express');

// 1. Require a built-in vs a package
function typesDemo() {
  // TODO: log typeof path and typeof express
}

// 2. Inspect a package's shape
function inspectExpress() {
  // TODO: log typeof express and Object.keys(express)
}

// 3. Read this repo's actual installed version
function readInstalledExpressVersion() {
  // TODO: build the path to node_modules/express/package.json from
  // __dirname (up two levels to repo root, then into node_modules),
  // read + JSON.parse it, log the version field
}

// 4. A package that doesn't exist
function requireMissingPackage() {
  // TODO: try/catch require('not-a-real-package'), log the caught error's message
}

// 5. Stretch: compare declared vs installed
function compareVersions() {
  // TODO: read the root package.json's dependencies.express range AND the
  // installed node_modules/express/package.json version, log both
}

typesDemo();
inspectExpress();
readInstalledExpressVersion();
requireMissingPackage();
compareVersions();
