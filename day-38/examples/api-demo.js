// The full async/await + try/catch + JSON + render pattern
// Open examples/index.html (needs internet access), check the page and console (F12).

const statusEl = document.getElementById('status');
const userList = document.getElementById('userList');

function renderUsers(users) {
  userList.innerHTML = '';
  users.forEach((user) => {
    const li = document.createElement('li');
    li.textContent = user.name;
    userList.appendChild(li);
  });
}

async function loadUsers() {
  statusEl.textContent = 'Loading...';
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const users = await response.json();
    renderUsers(users);
    statusEl.textContent = '';
  } catch (error) {
    statusEl.textContent = `Failed to load: ${error.message}`;
  }
}
loadUsers();

async function createPost() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'My post', body: 'Content here' }),
  });
  const data = await response.json();
  console.log('created (fake):', data);
}
createPost();

async function checkNotFound() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts/99999');
  console.log('response.ok for a missing post:', response.ok, '| status:', response.status);
}
checkNotFound();
