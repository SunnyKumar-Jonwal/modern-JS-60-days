// Reading this repo's own package.json to see the concepts for real.
// (fs.readFileSync is a Node built-in — full fs coverage is Module 6.)
// Run with: node day-49/examples/explore-package-json.js

const fs = require('fs');
const path = require('path');

const packageJsonPath = path.join(__dirname, '..', '..', 'package.json');
const raw = fs.readFileSync(packageJsonPath, 'utf8');
const pkg = JSON.parse(raw);

console.log('name:', pkg.name);
console.log('version:', pkg.version);

console.log('scripts:');
Object.entries(pkg.scripts || {}).forEach(([name, command]) => {
  const runner = name === 'test' ? 'npm test' : `npm run ${name}`;
  console.log(`  "${runner}" runs: ${command}`);
});

console.log('devDependencies:', Object.keys(pkg.devDependencies || {}));
console.log('dependencies:', Object.keys(pkg.dependencies || {}));

function isPatchUpdate(oldVersion, newVersion) {
  const [oldMajor, oldMinor] = oldVersion.split('.');
  const [newMajor, newMinor] = newVersion.split('.');
  return oldMajor === newMajor && oldMinor === newMinor;
}
console.log('isPatchUpdate("4.2.1", "4.2.5"):', isPatchUpdate('4.2.1', '4.2.5'));
console.log('isPatchUpdate("4.2.1", "4.3.0"):', isPatchUpdate('4.2.1', '4.3.0'));
