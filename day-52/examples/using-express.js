// Requiring and inspecting a real npm package (not building a server yet — Day 53)
// Run with: node day-52/examples/using-express.js

const path = require('path');
const express = require('express');

console.log('typeof path:', typeof path);
console.log('typeof express:', typeof express);
console.log('a sample of what express exports:', Object.keys(express).slice(0, 5));

const fs = require('fs');
const expressPackageJsonPath = path.join(__dirname, '..', '..', 'node_modules', 'express', 'package.json');
const expressPkg = JSON.parse(fs.readFileSync(expressPackageJsonPath, 'utf8'));
console.log('installed express version:', expressPkg.version);

try {
  require('not-a-real-package');
} catch (error) {
  console.log('Caught error for a missing package:', error.message);
}
