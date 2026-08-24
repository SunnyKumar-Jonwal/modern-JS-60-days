// Day 37 Exercises
// Fill in each TODO, then run: node day-37/exercises/exercises.js

// 1. Round-trip an object
function roundTripObject() {
  const original = { title: 'Dune', year: 1965 };
  // TODO: stringify, parse back, log whether they match via
  // JSON.stringify comparison
}

// 2. Pretty print
function prettyPrint() {
  const data = { a: 1, b: [1, 2, 3] };
  // TODO: JSON.stringify with 2-space indentation, log it
}

// 3. What gets dropped
function whatGetsDropped() {
  const withExtras = {
    name: 'test',
    fn: function () {},
    missing: undefined,
    value: 42,
  };
  // TODO: stringify it, log the result
  // Comment: note which properties survived and which didn't
}

// 4. Handle malformed JSON
function handleMalformedJson() {
  const broken = '{ bad json }';
  // TODO: try/catch a JSON.parse of `broken`, log a friendly error message
}

// 5. Stretch: nested structure round-trip
function nestedRoundTrip() {
  const data = { list: [{ deep: { value: 'found me' } } ] };
  // TODO: stringify + parse, then log the deeply nested value to confirm it survived
}

roundTripObject();
prettyPrint();
whatGetsDropped();
handleMalformedJson();
nestedRoundTrip();
