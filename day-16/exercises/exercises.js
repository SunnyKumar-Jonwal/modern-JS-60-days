// Day 16 Exercises
// Fill in each TODO, then run: node day-16/exercises/exercises.js

// 1. Method call
function methodCall() {
  const robot = {
    id: 'R2D2',
    identify() {
      // TODO: return a string using this.id
    },
  };
  // TODO: call robot.identify() and log the result
}

// 2. Losing this
function losingThis() {
  const robot = {
    id: 'R2D2',
    identify() {
      return `I am ${this.id}`;
    },
  };
  // TODO: pull identify off robot into a variable, call it standalone, log
  // the (wrong) result
}

// 3. Fix with bind
function fixWithBind() {
  const robot = {
    id: 'R2D2',
    identify() {
      return `I am ${this.id}`;
    },
  };
  // TODO: extract identify, .bind(robot) it, call the bound version, log it
}

// 4. Arrow vs regular in a callback
function arrowVsRegularCallback() {
  const robot = {
    id: 'R2D2',
    delayedRegular() {
      // TODO: setTimeout with a regular function logging this.id
    },
    delayedArrow() {
      // TODO: setTimeout with an arrow function logging this.id
    },
  };
  robot.delayedRegular();
  robot.delayedArrow();
}

// 5. Stretch: call/apply
function whoAmI() {
  // TODO: return this.id
}

methodCall();
losingThis();
fixWithBind();
arrowVsRegularCallback();
const droid1 = { id: 'C3PO' };
const droid2 = { id: 'BB8' };
console.log('call with droid1:', whoAmI.call(droid1));
console.log('call with droid2:', whoAmI.call(droid2));
