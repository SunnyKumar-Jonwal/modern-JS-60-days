// Day 29 Exercises
// Open exercises/index.html, add/remove items, check the console (F12).

let books = ['Dune', 'Foundation'];

const list = document.getElementById('list');
const count = document.getElementById('count');

function render() {
  // TODO: clear #list, rebuild it from `books`, give each <li> a delete
  // button with a data-index, and update #count
}

function addBook(title) {
  // TODO: push to books, render()
}

function removeBook(index) {
  // TODO: remove that index from books (without mutating in place), render()
}

document.getElementById('addBtn').addEventListener('click', () => {
  // TODO: read the input, addBook() if non-empty, clear the input
});

// TODO: ONE delegated click listener on `list` that calls removeBook()
// using the clicked delete button's data-index

// TODO: load `books` from localStorage on start (Day 27 pattern), and save
// it after every addBook/removeBook call

render();
