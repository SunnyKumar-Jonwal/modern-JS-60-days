// Day 31 Exercises
// Fill in each TODO, then run: node day-31/exercises/exercises.js

// 1. Basic async callback
function basicAsyncCallback() {
  // TODO: setTimeout logging 'delayed message' after 500ms, then log
  // 'immediate message' right after scheduling it
}

// 2. A function that takes a callback
function fetchUserName(id, callback) {
  // TODO: setTimeout to simulate delay, then callback(null, 'User' + id)
}

// 3. Error-first convention
function divide(a, b, callback) {
  // TODO: callback(new Error(...)) if b is 0, else callback(null, a / b)
}

// 4. Build a small pyramid
function step1(callback) {
  // TODO: setTimeout, log progress, call callback(1)
}
function step2(prev, callback) {
  // TODO: setTimeout, log progress using prev, call callback(prev + 1)
}
function step3(prev, callback) {
  // TODO: setTimeout, log progress using prev, call callback(prev + 1)
}

// 5. Stretch: after building the pyramid below, add a comment identifying
// at least two ways this would get worse with proper error handling added.

basicAsyncCallback();

fetchUserName(7, (error, name) => {
  if (error) {
    console.error(error);
    return;
  }
  console.log('fetched:', name);
});

divide(10, 2, (error, result) => {
  if (error) {
    console.error(error.message);
    return;
  }
  console.log('result:', result);
});

step1((result1) => {
  step2(result1, (result2) => {
    step3(result2, (result3) => {
      console.log('pyramid finished:', result3);
    });
  });
});
