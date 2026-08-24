// Day 22 Solutions
// Open solutions/index.html in a browser, check the console (F12) and page.

const list = document.getElementById('list');

function createAndAppend() {
  const item = document.createElement('li');
  item.textContent = 'Learn the DOM';
  list.appendChild(item);
}

function prependItem() {
  const item = document.createElement('li');
  item.textContent = 'This appears at the top';
  list.prepend(item);
}

function removeFirstItem() {
  const first = list.querySelector('li');
  first.remove();
}

function useDataAttribute() {
  const item = document.createElement('li');
  item.textContent = 'Has a data attribute';
  item.setAttribute('data-priority', 'high');
  list.appendChild(item);
  console.log('data-priority via dataset:', item.dataset.priority);
}

function cloneTemplate() {
  const template = document.querySelector('.template');
  const clone1 = template.cloneNode(true);
  clone1.textContent = 'Cloned item 1';
  clone1.style.display = 'list-item';
  const clone2 = template.cloneNode(true);
  clone2.textContent = 'Cloned item 2';
  clone2.style.display = 'list-item';
  list.append(clone1, clone2);
}

createAndAppend();
prependItem();
removeFirstItem();
useDataAttribute();
cloneTemplate();
