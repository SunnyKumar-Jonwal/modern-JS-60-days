// Day 26 Exercises
// Open exercises/index.html, try submitting with various values, check the console (F12).

const form = document.getElementById('signupForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const ageInput = document.getElementById('age');
const result = document.getElementById('result');

function setError(fieldId, message) {
  document.getElementById(`${fieldId}Error`).textContent = message;
}

function validateName() {
  // TODO: trim, check non-empty, setError('name', ...) or clear it, return boolean
}

function validateEmail() {
  // TODO: check for '@' and a '.' after it, setError('email', ...) or clear, return boolean
}

function validateAge() {
  // TODO: check it's a number between 1 and 120, setError('age', ...) or clear, return boolean
}

// 5. Stretch: wire these up to 'input' events too, once written above
// TODO

form.addEventListener('submit', (event) => {
  event.preventDefault();
  // TODO: run all three validators, only log success + show `result` if all pass
});
