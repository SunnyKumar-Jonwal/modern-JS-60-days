// State -> render -> events -> update state -> re-render
// Open examples/index.html, add/remove items, check the console (F12).

let items = ['Buy milk', 'Walk the dog'];

const list = document.getElementById('list');
const count = document.getElementById('count');

function render() {
  list.innerHTML = '';
  items.forEach((item, index) => {
    const li = document.createElement('li');
    li.textContent = item;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'x';
    deleteBtn.dataset.index = index;
    li.appendChild(deleteBtn);

    list.appendChild(li);
  });
  count.textContent = `${items.length} item(s)`;
  console.log('rendered:', items);
}

function addItem(text) {
  items.push(text);
  render();
}

function removeItem(index) {
  items = items.slice(0, index).concat(items.slice(index + 1));
  render();
}

document.getElementById('addBtn').addEventListener('click', () => {
  const input = document.getElementById('newItemInput');
  const text = input.value.trim();
  if (text) {
    addItem(text);
    input.value = '';
  }
});

// One delegated listener handles delete clicks for every item, present or future.
list.addEventListener('click', (event) => {
  if (event.target.tagName === 'BUTTON') {
    removeItem(Number(event.target.dataset.index));
  }
});

render();
