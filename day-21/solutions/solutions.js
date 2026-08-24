// Day 21 Solutions
// Open solutions/index.html in a browser, check the console (F12).

function selectById() {
  const title = document.getElementById('title');
  console.log('title.textContent:', title.textContent);
}

function selectFirstItem() {
  const firstItem = document.querySelector('.item');
  firstItem.textContent = 'Item one (changed)';
  console.log('changed first item:', firstItem.textContent);
}

function selectAllItems() {
  const allItems = document.querySelectorAll('.item');
  console.log('number of .item elements:', allItems.length);
}

function highlightBox() {
  const box = document.getElementById('box');
  box.classList.add('highlighted');
}

function safelyHandleMissing() {
  const missing = document.querySelector('#does-not-exist');
  console.log('missing element:', missing);
  if (missing) {
    missing.textContent = 'found it';
  } else {
    console.log('safely handled: element does not exist');
  }
}

selectById();
selectFirstItem();
selectAllItems();
highlightBox();
safelyHandleMissing();
