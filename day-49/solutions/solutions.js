// Day 49 Solutions
// Run with: node day-49/solutions/solutions.js

const fs = require('fs');
const path = require('path');

// 1. Read package.json programmatically
function readRepoPackageJson() {
  const packageJsonPath = path.join(__dirname, '..', '..', 'package.json');
  const raw = fs.readFileSync(packageJsonPath, 'utf8');
  const pkg = JSON.parse(raw);
  console.log('name:', pkg.name);
  console.log('version:', pkg.version);
  return pkg;
}

// 2. List dependencies vs devDependencies
function listDependencyKeys(pkg) {
  console.log('dependencies:', Object.keys(pkg.dependencies || {}));
  console.log('devDependencies:', Object.keys(pkg.devDependencies || {}));
}

// 3. Semver comparison
function isPatchUpdate(oldVersion, newVersion) {
  const [oldMajor, oldMinor] = oldVersion.split('.');
  const [newMajor, newMinor] = newVersion.split('.');
  return oldMajor === newMajor && oldMinor === newMinor;
}

// 4. Explain scripts
function explainScripts(pkg) {
  Object.entries(pkg.scripts || {}).forEach(([name, command]) => {
    const runner = name === 'test' ? 'npm test' : `npm run ${name}`;
    console.log(`"${runner}" runs: ${command}`);
  });
}

// 5. Stretch answer:
// Yes — npm's node_modules can nest dependencies. If A and C need
// incompatible ranges of B, npm installs B@2.x at the top level for A
// (say), and a SEPARATE copy of B@1.x nested inside C's own node_modules
// folder, so each package gets a version satisfying its own ^range. This is
// exactly why two copies of the "same" package sometimes end up installed.

const pkg = readRepoPackageJson();
listDependencyKeys(pkg);
explainScripts(pkg);
console.log('isPatchUpdate("1.0.0", "1.0.3"):', isPatchUpdate('1.0.0', '1.0.3'));
console.log('isPatchUpdate("1.0.0", "2.0.0"):', isPatchUpdate('1.0.0', '2.0.0'));
