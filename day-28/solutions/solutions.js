// Day 28 Solutions
// Open solutions/index.html (needs internet access), check console (F12) and the page.

function basicFetch() {
  fetch('https://jsonplaceholder.typicode.com/todos/1')
    .then((response) => response.json())
    .then((todo) => {
      console.log('fetched todo:', todo);
    })
    .catch((error) => console.error(error));
}

function renderToPage() {
  fetch('https://jsonplaceholder.typicode.com/todos/1')
    .then((response) => response.json())
    .then((todo) => {
      document.getElementById('output').textContent = `Todo title: ${todo.title}`;
    })
    .catch((error) => console.error(error));
}

function handleFetchError() {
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
}

function windowAndNavigator() {
  console.log('window.innerWidth:', window.innerWidth);
  console.log('navigator.onLine:', navigator.onLine);
}

function fetchAList() {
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
    .catch((error) => console.error(error));
}

basicFetch();
renderToPage();
handleFetchError();
windowAndNavigator();
fetchAList();
