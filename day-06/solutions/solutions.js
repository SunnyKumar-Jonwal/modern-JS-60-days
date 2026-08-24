// Day 6 Solutions
// Run with: node day-06/solutions/solutions.js

// 1. Grade classifier
function gradeClassifier(score) {
  if (score >= 90) {
    return 'A';
  } else if (score >= 80) {
    return 'B';
  } else if (score >= 70) {
    return 'C';
  } else {
    return 'F';
  }
}

// 2. Switch on season
function seasonForMonth(month) {
  switch (month) {
    case 'December':
    case 'January':
    case 'February':
      return 'winter';
    case 'March':
    case 'April':
    case 'May':
      return 'spring';
    case 'June':
    case 'July':
    case 'August':
      return 'summer';
    case 'September':
    case 'October':
    case 'November':
      return 'fall';
    default:
      return 'unknown month';
  }
}

// 3. Truthy condition
function truthyCondition(value) {
  if (value) {
    console.log('branch ran: value was truthy ->', JSON.stringify(value));
  } else {
    console.log('branch ran: value was falsy ->', JSON.stringify(value));
  }
  // No explicit comparison operator was used — `value` itself was checked
  // for truthiness, so '', 0, null, undefined, NaN, and false all go to
  // the else branch, and everything else goes to the if branch.
}

// 4. Fallthrough bug — fixed with the missing break
function fallthroughBug(x) {
  let result = '';
  switch (x) {
    case 1:
      result = 'one';
      break; // added: without this, case 1 fell through into case 2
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
  if (a === b && b === c) {
    return 'equilateral';
  } else if (a === b || b === c || a === c) {
    return 'isosceles';
  } else {
    return 'scalene';
  }
}

console.log('gradeClassifier(85):', gradeClassifier(85));
console.log('seasonForMonth("July"):', seasonForMonth('July'));
truthyCondition('hi');
console.log('fallthroughBug(1):', fallthroughBug(1));
console.log('classifyTriangle(3,3,3):', classifyTriangle(3, 3, 3));
console.log('classifyTriangle(3,3,4):', classifyTriangle(3, 3, 4));
console.log('classifyTriangle(3,4,5):', classifyTriangle(3, 4, 5));
