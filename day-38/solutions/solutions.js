// Day 38 Solutions
// Open solutions/index.html (needs internet access), check the page and console (F12).

const statusEl = document.getElementById('status');
const postList = document.getElementById('postList');

// 1 & 2. async/await fetch + render, with a loading state
async function loadPosts() {
  statusEl.textContent = 'Loading...';
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const posts = await response.json();
    postList.innerHTML = '';
    posts.forEach((post) => {
      const li = document.createElement('li');
      li.textContent = post.title;
      postList.appendChild(li);
    });
    statusEl.textContent = '';
  } catch (error) {
    statusEl.textContent = `Failed to load: ${error.message}`;
  }
}

// 3. Error state
async function loadWithError() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/this-does-not-exist');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
  } catch (error) {
    console.log('handled error state:', error.message);
  }
}

// 4. POST a value
async function createPost() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Learning fetch' }),
  });
  const data = await response.json();
  console.log('created (fake):', data);
}

// 5. Stretch: response.ok check
async function checkNotFound() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts/99999');
  if (!response.ok) {
    statusEl.textContent = `Error: HTTP ${response.status}`;
  }
}

loadPosts();
loadWithError();
createPost();
checkNotFound();
