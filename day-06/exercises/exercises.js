// Day 6 Exercises
// Fill in each TODO, then run: node day-06/exercises/exercises.js

// 1. Grade classifier
function gradeClassifier(score) {
  // TODO: return 'A' (90+), 'B' (80+), 'C' (70+), else 'F'
}

// 2. Switch on season
function seasonForMonth(month) {
  // TODO: switch on month name, group into 'winter', 'spring', 'summer', 'fall'
}

// 3. Truthy condition
function truthyCondition(value) {
  // TODO: write an if using `value` directly as the condition (not a boolean
  // comparison), log which branch ran, and comment on why
}

// 4. Fallthrough bug — this switch is missing a break. Fix it.
function fallthroughBug(x) {
  let result = '';
  switch (x) {
    case 1:
      result = 'one';
      // TODO: this case is missing something — add it, then delete the
      // eslint-disable comment below once fixed.
      // eslint-disable-next-line no-fallthrough
    case 2:
      result = 'two';
      break;
    default:
      result = 'other';
  }
  return result;
}

// 5. Stretch: triangle classifier
function classifyTriangle(a, b, c) {
  // TODO: return 'equilateral', 'isosceles', or 'scalene'
}

console.log('gradeClassifier(85):', gradeClassifier(85));
console.log('seasonForMonth("July"):', seasonForMonth('July'));
truthyCondition('hi');
console.log('fallthroughBug(1):', fallthroughBug(1));
console.log('classifyTriangle(3,3,3):', classifyTriangle(3, 3, 3));
