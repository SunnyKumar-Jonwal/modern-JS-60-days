// Day 22 Exercises
// Open exercises/index.html in a browser, check the console (F12) and page.

const list = document.getElementById('list');

function createAndAppend() {
  // TODO: create an <li> with text 'Learn the DOM', append to `list`
}

function prependItem() {
  // TODO: create another <li>, prepend it to `list`
}

function removeFirstItem() {
  // TODO: select the first <li> in `list` and remove it
}

function useDataAttribute() {
  // TODO: create an <li>, setAttribute('data-priority', 'high'),
  // append it, then log element.dataset.priority
}

function cloneTemplate() {
  // TODO: select .template, cloneNode(true) twice, set different text and
  // display:'list-item' on each, append both to `list`
}

createAndAppend();
prependItem();
removeFirstItem();
useDataAttribute();
cloneTemplate();
