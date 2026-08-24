// Day 27 Solutions
// Open solutions/index.html, click around, RELOAD, check the console (F12).

function saveAndLoadString() {
  localStorage.setItem('exUsername', 'Grace');
  console.log('exUsername:', localStorage.getItem('exUsername'));
}

function saveAndLoadObject() {
  const settings = { theme: 'light', fontSize: 14 };
  localStorage.setItem('exSettings', JSON.stringify(settings));
  const stored = JSON.parse(localStorage.getItem('exSettings'));
  console.log('exSettings.theme:', stored.theme);
}

function removeAndCheck() {
  localStorage.setItem('exTemp', 'temporary');
  localStorage.removeItem('exTemp');
  console.log('exTemp after removeItem:', localStorage.getItem('exTemp'));
}

function sessionVsLocal() {
  sessionStorage.setItem('exShared', 'same value');
  localStorage.setItem('exShared', 'same value');
  // sessionStorage: cleared as soon as this tab/window is closed.
  // localStorage: still there next time, even after closing and reopening
  // the browser entirely — a simple reload doesn't clear either one.
  console.log('sessionVsLocal set on both storages');
}

function persistedCounter() {
  const countDisplay = document.getElementById('countDisplay');
  let count = Number(localStorage.getItem('exClickCount')) || 0;
  countDisplay.textContent = `Count: ${count}`;

  document.getElementById('incrementBtn').addEventListener('click', () => {
    count += 1;
    localStorage.setItem('exClickCount', String(count));
    countDisplay.textContent = `Count: ${count}`;
  });
}

saveAndLoadString();
saveAndLoadObject();
removeAndCheck();
sessionVsLocal();
persistedCounter();

document.getElementById('clearBtn').addEventListener('click', () => {
  localStorage.clear();
  sessionStorage.clear();
  console.log('storage cleared');
});
