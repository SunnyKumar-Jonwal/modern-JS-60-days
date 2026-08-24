// Loading / success / error states, a disabled-while-busy button, no overlap
// Open examples/index.html (needs internet access), click the button, check console (F12).

const loadBtn = document.getElementById('loadBtn');
const statusEl = document.getElementById('status');
const content = document.getElementById('content');

let isLoading = false;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function loadJoke() {
  if (isLoading) {
    console.log('already loading — ignoring click');
    return;
  }
  isLoading = true;
  loadBtn.disabled = true;
  statusEl.textContent = 'Loading...';
  content.innerHTML = '';

  try {
    const [response] = await Promise.all([
      fetch('https://official-joke-api.appspot.com/random_joke'),
      delay(400), // keeps the loading state visible even on a fast response
    ]);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const joke = await response.json();
    statusEl.textContent = '';
    content.innerHTML = `<p>${joke.setup}</p><p><strong>${joke.punchline}</strong></p>`;
  } catch (error) {
    statusEl.textContent = `Error: ${error.message}`;
    content.innerHTML = '';
  } finally {
    isLoading = false;
    loadBtn.disabled = false;
  }
}

loadBtn.addEventListener('click', loadJoke);
