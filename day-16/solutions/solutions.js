// Day 16 Solutions
// Run with: node day-16/solutions/solutions.js

// 1. Method call
function methodCall() {
  const robot = {
    id: 'R2D2',
    identify() {
      return `I am ${this.id}`;
    },
  };
  console.log(robot.identify());
}

// 2. Losing this
function losingThis() {
  const robot = {
    id: 'R2D2',
    identify() {
      return `I am ${this.id}`;
    },
  };
  const identifyFn = robot.identify;
  console.log('losing this:', identifyFn());
}

// 3. Fix with bind
function fixWithBind() {
  const robot = {
    id: 'R2D2',
    identify() {
      return `I am ${this.id}`;
    },
  };
  const boundIdentify = robot.identify.bind(robot);
  console.log('fixed with bind:', boundIdentify());
}

// 4. Arrow vs regular in a callback
function arrowVsRegularCallback() {
  const robot = {
    id: 'R2D2',
    delayedRegular() {
      setTimeout(function () {
        console.log('regular callback this.id:', this.id);
      }, 0);
    },
    delayedArrow() {
      setTimeout(() => {
        console.log('arrow callback this.id:', this.id);
      }, 0);
    },
  };
  robot.delayedRegular();
  robot.delayedArrow();
}

// 5. Stretch: call/apply
function whoAmI() {
  return this.id;
}

methodCall();
losingThis();
fixWithBind();
arrowVsRegularCallback();
const droid1 = { id: 'C3PO' };
const droid2 = { id: 'BB8' };
console.log('call with droid1:', whoAmI.call(droid1));
console.log('call with droid2:', whoAmI.call(droid2));
