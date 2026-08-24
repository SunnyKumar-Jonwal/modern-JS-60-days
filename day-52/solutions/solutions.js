// Day 52 Solutions
// Run with: node day-52/solutions/solutions.js

const path = require('path');
const fs = require('fs');
const express = require('express');

const repoRoot = path.join(__dirname, '..', '..');

function typesDemo() {
  console.log('typeof path:', typeof path);
  console.log('typeof express:', typeof express);
}

function inspectExpress() {
  console.log('typeof express:', typeof express);
  console.log('Object.keys(express):', Object.keys(express));
}

function readInstalledExpressVersion() {
  const expressPackageJsonPath = path.join(repoRoot, 'node_modules', 'express', 'package.json');
  const expressPkg = JSON.parse(fs.readFileSync(expressPackageJsonPath, 'utf8'));
  console.log('installed express version:', expressPkg.version);
  return expressPkg.version;
}

function requireMissingPackage() {
  try {
    require('not-a-real-package');
  } catch (error) {
    console.log('Caught:', error.message);
  }
}

function compareVersions() {
  const rootPkg = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
  const declaredRange = rootPkg.dependencies.express;
  const installedVersion = readInstalledExpressVersion();
  console.log('declared range:', declaredRange, '| installed:', installedVersion);
}

typesDemo();
inspectExpress();
readInstalledExpressVersion();
requireMissingPackage();
compareVersions();
