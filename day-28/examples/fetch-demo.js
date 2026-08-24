// A first look at fetch() — full depth comes in Module 4.
// Open examples/index.html (needs internet access), check console (F12) and the page.

fetch('https://jsonplaceholder.typicode.com/todos/1')
  .then((response) => response.json())
  .then((todo) => {
    console.log('fetched todo:', todo);
    document.getElementById('output').textContent = `Todo title: ${todo.title}`;
  })
  .catch((error) => {
    console.error('Request failed:', error);
    document.getElementById('output').textContent = 'Failed to load todo.';
  });

fetch('https://jsonplaceholder.typicode.com/this-does-not-exist')
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
  })
  .catch((error) => {
    console.log('Caught expected error for bad URL:', error.message);
  });

console.log('window.innerWidth:', window.innerWidth);
console.log('navigator.onLine:', navigator.onLine);

fetch('https://jsonplaceholder.typicode.com/users')
  .then((response) => response.json())
  .then((users) => {
    const userList = document.getElementById('userList');
    users.slice(0, 3).forEach((user) => {
      const li = document.createElement('li');
      li.textContent = user.name;
      userList.appendChild(li);
    });
  })
  .catch((error) => {
    console.error('Failed to load users:', error);
  });
