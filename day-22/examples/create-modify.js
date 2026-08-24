// Creating, inserting, removing, and cloning elements
// Open examples/index.html in a browser and check the console (F12).

const list = document.getElementById('list');

const firstItem = document.createElement('li');
firstItem.textContent = 'Learn the DOM';
list.appendChild(firstItem);
console.log('appended first item');

const secondItem = document.createElement('li');
secondItem.textContent = 'This appears at the top';
list.prepend(secondItem);
console.log('prepended second item');

const thirdItem = document.createElement('li');
thirdItem.textContent = 'Has a data attribute';
thirdItem.setAttribute('data-priority', 'high');
list.appendChild(thirdItem);
console.log('data-priority via dataset:', thirdItem.dataset.priority);

const toRemove = document.createElement('li');
toRemove.textContent = 'This will be removed';
list.appendChild(toRemove);
toRemove.remove();
console.log('removed the temporary item');

const template = document.querySelector('.template');
const clone1 = template.cloneNode(true);
clone1.textContent = 'Cloned item 1';
clone1.style.display = 'list-item';
const clone2 = template.cloneNode(true);
clone2.textContent = 'Cloned item 2';
clone2.style.display = 'list-item';
list.append(clone1, clone2);
console.log('appended two clones');
