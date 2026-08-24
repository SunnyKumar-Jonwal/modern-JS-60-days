// Object.create, constructor functions, .prototype, the prototype chain
// Run with: node day-41/examples/prototypes.js

const animal = {
  eat() {
    return `${this.name} is eating`;
  },
};

const dog = Object.create(animal);
dog.name = 'Rex';
console.log(dog.eat());

function Animal(name) {
  this.name = name;
}
Animal.prototype.eat = function () {
  return `${this.name} is eating`;
};

const cat = new Animal('Whiskers');
console.log(cat.eat());

// eslint-disable-next-line no-prototype-builtins -- fine for a plain object like this one
console.log("cat.hasOwnProperty('name'):", cat.hasOwnProperty('name'));
// eslint-disable-next-line no-prototype-builtins -- fine for a plain object like this one
console.log("cat.hasOwnProperty('eat'):", cat.hasOwnProperty('eat'));
console.log("'eat' in cat:", 'eat' in cat);
console.log('Object.getPrototypeOf(cat) === Animal.prototype:', Object.getPrototypeOf(cat) === Animal.prototype);
console.log('cat instanceof Animal:', cat instanceof Animal);

// Shared vs. own state
Animal.prototype.legs = 4;
const anotherCat = new Animal('Tom');
console.log('both share prototype value:', cat.legs, anotherCat.legs);
cat.legs = 3; // sets an OWN property on cat, doesn't touch the prototype
console.log('after setting cat.legs directly:', cat.legs, anotherCat.legs);
