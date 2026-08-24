// Day 37 Solutions
// Run with: node day-37/solutions/solutions.js

// 1. Round-trip an object
function roundTripObject() {
  const original = { title: 'Dune', year: 1965 };
  const roundTripped = JSON.parse(JSON.stringify(original));
  console.log('round-trip matches:', JSON.stringify(roundTripped) === JSON.stringify(original));
}

// 2. Pretty print
function prettyPrint() {
  const data = { a: 1, b: [1, 2, 3] };
  console.log(JSON.stringify(data, null, 2));
}

// 3. What gets dropped
function whatGetsDropped() {
  const withExtras = {
    name: 'test',
    fn: function () {},
    missing: undefined,
    value: 42,
  };
  console.log(JSON.stringify(withExtras));
  // Only `name` and `value` survive — `fn` (a function) and `missing`
  // (undefined) are both dropped entirely by JSON.stringify.
}

// 4. Handle malformed JSON
function handleMalformedJson() {
  const broken = '{ bad json }';
  try {
    JSON.parse(broken);
  } catch (error) {
    console.log('Invalid JSON:', error.message);
  }
}

// 5. Stretch: nested structure round-trip
function nestedRoundTrip() {
  const data = { list: [{ deep: { value: 'found me' } }] };
  const roundTripped = JSON.parse(JSON.stringify(data));
  console.log('nested value survived:', roundTripped.list[0].deep.value);
}

roundTripObject();
prettyPrint();
whatGetsDropped();
handleMalformedJson();
nestedRoundTrip();
