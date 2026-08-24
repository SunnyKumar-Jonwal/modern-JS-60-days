// Day 27 Exercises
// Open exercises/index.html, click around, RELOAD, check the console (F12).

function saveAndLoadString() {
  // TODO: localStorage.setItem a username, then getItem it and log it
}

function saveAndLoadObject() {
  // TODO: JSON.stringify a small settings object into localStorage,
  // JSON.parse it back out, log one field
}

function removeAndCheck() {
  // TODO: set a key, removeItem it, log getItem afterward (should be null)
}

function sessionVsLocal() {
  // TODO: set the same value into sessionStorage and localStorage
  // Comment: explain what happens to each after closing vs reloading the tab
}

function persistedCounter() {
  const countDisplay = document.getElementById('countDisplay');
  // TODO: load a saved count (default 0), display it, and update+save it on
  // #incrementBtn clicks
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
