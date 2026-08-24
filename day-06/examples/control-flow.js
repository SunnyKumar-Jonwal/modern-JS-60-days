// if/else if/else and switch
// Run with: node day-06/examples/control-flow.js

function describeTemperature(temperature) {
  if (temperature > 30) {
    return 'hot';
  } else if (temperature > 15) {
    return 'mild';
  } else {
    return 'cold';
  }
}

console.log(describeTemperature(35));
console.log(describeTemperature(20));
console.log(describeTemperature(5));

function describeDay(day) {
  switch (day) {
    case 'Mon':
    case 'Tue':
    case 'Wed':
    case 'Thu':
    case 'Fri':
      return 'weekday';
    case 'Sat':
    case 'Sun':
      return 'weekend';
    default:
      return 'not a valid day';
  }
}

console.log(describeDay('Wed'));
console.log(describeDay('Sat'));
console.log(describeDay('Someday'));

// switch uses strict comparison — '5' (string) will not match 5 (number)
switch ('5') {
  case 5:
    console.log('matched number 5');
    break;
  case '5':
    console.log('matched string "5"');
    break;
  default:
    console.log('no match');
}
