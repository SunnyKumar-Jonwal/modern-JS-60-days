// localStorage / sessionStorage basics, JSON round-tripping, a persisted counter
// Open examples/index.html, click around, RELOAD the page, check console (F12).

localStorage.setItem('username', 'Ada');
console.log('username from localStorage:', localStorage.getItem('username'));

const settings = { theme: 'dark', fontSize: 16 };
localStorage.setItem('settings', JSON.stringify(settings));
const storedSettings = JSON.parse(localStorage.getItem('settings'));
console.log('settings.theme after round-trip:', storedSettings.theme);

localStorage.setItem('temp', 'will be removed');
localStorage.removeItem('temp');
console.log('temp after removeItem:', localStorage.getItem('temp')); // null

sessionStorage.setItem('sessionOnly', 'gone when tab closes');
localStorage.setItem('persistent', 'survives tab close');
console.log('sessionOnly:', sessionStorage.getItem('sessionOnly'));
console.log('persistent:', localStorage.getItem('persistent'));

// Persisted click counter — survives page reloads
const countDisplay = document.getElementById('countDisplay');
let count = Number(localStorage.getItem('clickCount')) || 0;
countDisplay.textContent = `Count: ${count}`;

document.getElementById('incrementBtn').addEventListener('click', () => {
  count += 1;
  localStorage.setItem('clickCount', String(count));
  countDisplay.textContent = `Count: ${count}`;
});

document.getElementById('clearBtn').addEventListener('click', () => {
  localStorage.clear();
  count = 0;
  countDisplay.textContent = 'Count: 0';
  console.log('storage cleared');
});
