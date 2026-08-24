// addEventListener, the event object, input vs change, removing listeners
// Open examples/index.html and interact with it, checking the console (F12).

let clicks = 0;
const button = document.getElementById('clickMe');
const clickCount = document.getElementById('clickCount');

button.addEventListener('click', function (event) {
  clicks += 1;
  clickCount.textContent = `Clicks: ${clicks}`;
  console.log('click event.type:', event.type, '| target:', event.target.textContent);
});

const textInput = document.getElementById('textInput');
const echo = document.getElementById('echo');
textInput.addEventListener('input', (event) => {
  echo.textContent = `You typed: ${event.target.value}`;
});

// A listener that gets removed after firing once
function logOnce(event) {
  console.log('logOnce fired for:', event.type);
  button.removeEventListener('click', logOnce);
  console.log('logOnce has now been removed — it will not fire again');
}
button.addEventListener('click', logOnce);

document.addEventListener('keydown', (event) => {
  console.log('keydown:', event.key);
});
