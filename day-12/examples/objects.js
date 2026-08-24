// Objects: access, mutation, property checks, Object.keys/values/entries
// Run with: node day-12/examples/objects.js

const person = {
  name: 'Ada',
  age: 30,
  greet() {
    return `Hi, I'm ${this.name}`;
  },
};

console.log('dot notation:', person.name);
const key = 'age';
console.log('bracket notation with dynamic key:', person[key]);
console.log(person.greet());

person.email = 'ada@example.com';
console.log('after adding email:', person);
person.age = 31;
console.log('after updating age:', person);
delete person.email;
console.log('after deleting email:', person);

console.log("'name' in person:", 'name' in person);
console.log("'toString' in person:", 'toString' in person); // inherited
// eslint-disable-next-line no-prototype-builtins -- fine for a plain object literal like this one; Object.prototype.hasOwnProperty.call(obj, key) is the bulletproof form for objects that might override hasOwnProperty
console.log("person.hasOwnProperty('toString'):", person.hasOwnProperty('toString'));

const scores = { alice: 90, bob: 85, carol: 95 };
console.log('keys:', Object.keys(scores));
console.log('values:', Object.values(scores));
console.log('entries:', Object.entries(scores));

const company = { hq: { city: 'Remote', country: 'n/a' } };
console.log('nested read:', company.hq.city);
company.hq.city = 'Berlin';
console.log('nested update:', company.hq.city);
