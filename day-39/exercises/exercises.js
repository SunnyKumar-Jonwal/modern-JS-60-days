// Day 39 Exercises
// Open exercises/index.html (needs internet access), click around, check console (F12).

const loadBtn = document.getElementById('loadBtn');
const statusEl = document.getElementById('status');
const content = document.getElementById('content');

let isLoading = false;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function loadJoke() {
  // 3. Prevent overlapping requests
  // TODO: if isLoading, log and return early

  // 2. Disable while busy
  // TODO: set isLoading = true, disable loadBtn

  // 1. Three states, one function
  // TODO: show 'Loading...' in #status, clear #content
  // TODO: try { fetch https://official-joke-api.appspot.com/random_joke,
  //   check response.ok, render setup/punchline into #content, clear #status }
  // TODO: catch { show 'Error: ...' in #status }
  // TODO: finally { isLoading = false, re-enable loadBtn }

  // 5. Stretch: wrap the fetch with Promise.all([fetchPromise, delay(400)])
  // so the loading state is visible for at least 400ms
}

loadBtn.addEventListener('click', loadJoke);
