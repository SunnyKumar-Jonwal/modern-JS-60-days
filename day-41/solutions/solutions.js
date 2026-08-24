// Day 41 Solutions
// Run with: node day-41/solutions/solutions.js

// 1. Object.create basics
function objectCreateBasics() {
  const vehicle = {
    honk() {
      return 'beep!';
    },
  };
  const car = Object.create(vehicle);
  console.log('car.honk():', car.honk());
}

// 2. Constructor function + .prototype
function Person(name, age) {
  this.name = name;
  this.age = age;
}
Person.prototype.introduce = function () {
  return `I'm ${this.name}, ${this.age} years old`;
};

// 3. hasOwnProperty vs in
function hasOwnVsIn() {
  const p = new Person('Ada', 30);
  // eslint-disable-next-line no-prototype-builtins -- fine for a plain object like this one
  console.log("p.hasOwnProperty('name'):", p.hasOwnProperty('name'));
  // eslint-disable-next-line no-prototype-builtins -- fine for a plain object like this one
  console.log("p.hasOwnProperty('introduce'):", p.hasOwnProperty('introduce'));
  console.log("'introduce' in p:", 'introduce' in p);
}

// 4. instanceof and the chain
function instanceofDemo() {
  const p = new Person('Grace', 40);
  console.log('p instanceof Person:', p instanceof Person);
  console.log(
    'Object.getPrototypeOf(p) === Person.prototype:',
    Object.getPrototypeOf(p) === Person.prototype,
  );
}

// 5. Stretch: shared vs own state
function sharedVsOwn() {
  Person.prototype.species = 'human';
  const p1 = new Person('Alan', 25);
  const p2 = new Person('Linus', 35);
  console.log('both share species:', p1.species, p2.species);
  p1.species = 'other';
  console.log('after setting p1.species directly:', p1.species, p2.species);
}

objectCreateBasics();
hasOwnVsIn();
instanceofDemo();
sharedVsOwn();
