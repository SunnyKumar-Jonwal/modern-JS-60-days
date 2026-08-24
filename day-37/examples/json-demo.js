// JSON.stringify, JSON.parse, pretty printing, what gets dropped, malformed JSON
// Run with: node day-37/examples/json-demo.js

const person = { name: 'Ada', age: 30, active: true, tags: ['engineer', 'mathematician'], address: null };

const jsonString = JSON.stringify(person);
console.log('stringified:', jsonString);

const parsedBack = JSON.parse(jsonString);
console.log('parsed back:', parsedBack);
console.log('round-trip matches original:', JSON.stringify(parsedBack) === JSON.stringify(person));

console.log('pretty printed:\n' + JSON.stringify(person, null, 2));

const withExtras = {
  name: 'Grace',
  greet: function () { return 'hi'; },
  missing: undefined,
  score: 100,
};
console.log('stringified with extras (function/undefined dropped):', JSON.stringify(withExtras));

const brokenJson = '{ "name": "Ada", }'; // trailing comma — invalid JSON
try {
  JSON.parse(brokenJson);
} catch (error) {
  console.log('Caught invalid JSON:', error.message);
}

const nested = {
  team: 'Engineering',
  members: [
    { name: 'Ada', skills: { primary: 'Math' } },
    { name: 'Grace', skills: { primary: 'Compilers' } },
  ],
};
const nestedRoundTrip = JSON.parse(JSON.stringify(nested));
console.log('nested field survived:', nestedRoundTrip.members[0].skills.primary);
