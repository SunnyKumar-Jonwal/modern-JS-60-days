// Custom JS validation with inline error messages, plus live re-validation
// Open examples/index.html, try submitting empty/bad/good values, check console (F12).

const form = document.getElementById('signupForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const ageInput = document.getElementById('age');
const result = document.getElementById('result');

function setError(fieldId, message) {
  document.getElementById(`${fieldId}Error`).textContent = message;
}

function validateName() {
  const value = nameInput.value.trim();
  if (value.length === 0) {
    setError('name', 'Name is required.');
    return false;
  }
  setError('name', '');
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  const atIndex = value.indexOf('@');
  const hasDotAfterAt = atIndex > -1 && value.indexOf('.', atIndex) > atIndex;
  if (!hasDotAfterAt) {
    setError('email', 'Enter a valid email address.');
    return false;
  }
  setError('email', '');
  return true;
}

function validateAge() {
  const value = Number(ageInput.value);
  if (!ageInput.value.trim() || Number.isNaN(value) || value < 1 || value > 120) {
    setError('age', 'Age must be a number between 1 and 120.');
    return false;
  }
  setError('age', '');
  return true;
}

// Live re-validation as the user types/fixes a field
nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
ageInput.addEventListener('input', validateAge);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const nameOk = validateName();
  const emailOk = validateEmail();
  const ageOk = validateAge();

  if (nameOk && emailOk && ageOk) {
    result.textContent = `Signed up: ${nameInput.value.trim()}, ${emailInput.value.trim()}, age ${ageInput.value.trim()}`;
    console.log('form is valid — submitted');
  } else {
    result.textContent = '';
    console.log('form has errors — not submitted');
  }
});
