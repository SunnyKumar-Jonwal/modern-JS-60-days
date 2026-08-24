// Selecting elements: querySelector, querySelectorAll, getElementById, etc.
// Open examples/index.html in a browser and check the console (F12).

const title = document.getElementById('title');
console.log('title.textContent:', title.textContent);

const firstItem = document.querySelector('.item');
console.log('first .item text:', firstItem.textContent);

const allItems = document.querySelectorAll('.item');
console.log('number of .item elements:', allItems.length);
allItems.forEach((item, index) => {
  console.log(`item ${index}:`, item.textContent);
});

const box = document.getElementById('box');
box.style.border = '2px solid teal';
box.style.padding = '8px';
box.textContent += ' (styled from JS!)';

const missing = document.querySelector('#does-not-exist');
console.log('missing element:', missing); // null
