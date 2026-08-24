// Day 41 Exercises
// Fill in each TODO, then run: node day-41/exercises/exercises.js

// 1. Object.create basics
function objectCreateBasics() {
  const vehicle = {
    honk() {
      return 'beep!';
    },
  };
  // TODO: create `car` via Object.create(vehicle), call car.honk()
}

// 2. Constructor function + .prototype
function Person(name, age) {
  // TODO: set this.name, this.age
}
// TODO: add Person.prototype.introduce = function() { ... }

// 3. hasOwnProperty vs in
function hasOwnVsIn() {
  const p = new Person('Ada', 30);
  // TODO: log p.hasOwnProperty('name'), p.hasOwnProperty('introduce'),
  // 'introduce' in p
}

// 4. instanceof and the chain
function instanceofDemo() {
  const p = new Person('Grace', 40);
  // TODO: log p instanceof Person, and
  // Object.getPrototypeOf(p) === Person.prototype
}

// 5. Stretch: shared vs own state
function sharedVsOwn() {
  // TODO: Person.prototype.species = 'human'; create two instances, log
  // both see it; set species on just one instance, show only it changed
}

objectCreateBasics();
hasOwnVsIn();
instanceofDemo();
sharedVsOwn();
