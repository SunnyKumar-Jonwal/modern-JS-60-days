// Day 29 Solutions
// Open solutions/index.html, add/remove items, check the console (F12).

let books = JSON.parse(localStorage.getItem('day29Books')) || ['Dune', 'Foundation'];

const list = document.getElementById('list');
const count = document.getElementById('count');

function save() {
  localStorage.setItem('day29Books', JSON.stringify(books));
}

function render() {
  list.innerHTML = '';
  books.forEach((title, index) => {
    const li = document.createElement('li');
    li.textContent = title;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'x';
    deleteBtn.dataset.index = index;
    li.appendChild(deleteBtn);

    list.appendChild(li);
  });
  count.textContent = `${books.length} book(s)`;
}

function addBook(title) {
  books.push(title);
  save();
  render();
}

function removeBook(index) {
  books = books.slice(0, index).concat(books.slice(index + 1));
  save();
  render();
}

document.getElementById('addBtn').addEventListener('click', () => {
  const input = document.getElementById('newItemInput');
  const title = input.value.trim();
  if (title) {
    addBook(title);
    input.value = '';
  }
});

list.addEventListener('click', (event) => {
  if (event.target.tagName === 'BUTTON') {
    removeBook(Number(event.target.dataset.index));
  }
});

render();
